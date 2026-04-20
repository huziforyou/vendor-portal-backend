const DispatchOrder = require('../models/DispatchOrder');

// @desc    Get all dispatch orders
// @route   GET /api/dispatch
// @access  Private
exports.getDispatchOrders = async (req, res, next) => {
  try {
    let query;

    // If vendor user, only show their dispatches
    if (req.user.role === 'vendor') {
      query = DispatchOrder.find({ assignedVendor: req.user.vendor });
    } else {
      query = DispatchOrder.find();
    }

    const orders = await query
      .populate('assignedDriver')
      .populate('assignedVendor')
      .sort('-createdAt');

    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single dispatch order
// @route   GET /api/dispatch/:id
// @access  Private
exports.getDispatchOrder = async (req, res, next) => {
  try {
    const order = await DispatchOrder.findById(req.params.id)
      .populate('assignedDriver')
      .populate('assignedVendor');

    if (!order) {
      return res.status(404).json({ success: false, error: 'Dispatch order not found' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @desc    Create dispatch order
// @route   POST /api/dispatch
// @access  Private (Admin/Super Admin)
exports.createDispatchOrder = async (req, res, next) => {
  try {
    req.body.createdBy = req.user.id;
    const order = await DispatchOrder.create(req.body);
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @desc    Update dispatch order
// @route   PUT /api/dispatch/:id
// @access  Private
exports.updateDispatchOrder = async (req, res, next) => {
  try {
    req.body.updatedBy = req.user.id;
    const order = await DispatchOrder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Dispatch order not found' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete dispatch order
// @route   DELETE /api/dispatch/:id
// @access  Private (Admin/Super Admin)
exports.deleteDispatchOrder = async (req, res, next) => {
  try {
    const order = await DispatchOrder.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, error: 'Dispatch order not found' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
