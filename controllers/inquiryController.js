const Inquiry = require('../models/Inquiry');

// Create a new loan inquiry
const createInquiry = async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);
    await inquiry.save();

    res.status(201).json({
      success: true,
      message: 'Loan inquiry submitted successfully',
      data: {
        id: inquiry._id,
        name: inquiry.name,
        email: inquiry.email,
        loanType: inquiry.loanType,
        monthlySalary: inquiry.monthlySalary,
        status: inquiry.status,
        createdAt: inquiry.createdAt
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'An inquiry with this email or mobile already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating inquiry',
      error: error.message
    });
  }
};

// Get a single inquiry by ID
const getInquiryById = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    res.status(200).json({
      success: true,
      data: inquiry
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid inquiry ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error fetching inquiry',
      error: error.message
    });
  }
};

// Get all inquiries (admin only)
const getAllInquiries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const loanType = req.query.loanType;
    
    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (loanType) filter.loanType = loanType;
    
    const skip = (page - 1) * limit;
    
    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');
    
    const total = await Inquiry.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);
    
    res.status(200).json({
      success: true,
      data: inquiries,
      pagination: {
        currentPage: page,
        totalPages,
        totalInquiries: total,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching inquiries',
      error: error.message
    });
  }
};

// Update inquiry status (admin only)
const updateInquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Inquiry status updated successfully',
      data: {
        id: inquiry._id,
        status: inquiry.status,
        updatedAt: inquiry.updatedAt
      }
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid inquiry ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error updating inquiry status',
      error: error.message
    });
  }
};

// Get inquiry statistics (admin only)
const getInquiryStats = async (req, res) => {
  try {
    const stats = await Inquiry.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const loanTypeStats = await Inquiry.aggregate([
      {
        $group: {
          _id: '$loanType',
          count: { $sum: 1 },
          totalSalary: { $sum: '$monthlySalary' }
        }
      }
    ]);
    
    const totalInquiries = await Inquiry.countDocuments();
    const totalSalary = await Inquiry.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$monthlySalary' }
        }
      }
    ]);
    
    res.status(200).json({
      success: true,
      data: {
        totalInquiries,
        totalSalary: totalSalary[0]?.total || 0,
        statusBreakdown: stats,
        loanTypeBreakdown: loanTypeStats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching inquiry statistics',
      error: error.message
    });
  }
};

module.exports = {
  createInquiry,
  getInquiryById,
  getAllInquiries,
  updateInquiryStatus,
  getInquiryStats
};
