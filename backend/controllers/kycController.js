const KYC = require('../models/kycSchema');

// Create KYC Entry
// exports.createKYC = async (req, res) => {
//     try {
//         const {
//             consignerMobileNo,
//             organizationType,
//             documentOneType,
//             documentTwoType
//         } = req.body;

//         // Check uploaded files
//         if (!req.files || !req.files['documentOne'] || !req.files['documentTwo']) {
//             return res.status(400).json({ message: 'Both document files are required.' });
//         }

//         const newKYC = new KYC({
//             consignerMobileNo,
//             organizationType,
//             documentOne: {
//                 documentType: documentOneType,
//                 filePath: req.files['documentOne'][0].path
//             },
//             documentTwo: {
//                 documentType: documentTwoType,
//                 filePath: req.files['documentTwo'][0].path
//             }
//         });

//         await newKYC.save();
//         res.status(201).json({ message: 'KYC submitted successfully!', data: newKYC });

//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Error creating KYC record' });
//     }
// };
exports.createKYC = async (req, res) => {
    try {
        const {
            consignerMobileNo,
            organizationType,
            documentOneType,
            documentTwoType
        } = req.body;

        // Check uploaded files
        if (!req.files || !req.files['documentOne'] || !req.files['documentTwo']) {
            return res.status(400).json({ message: 'Both document files are required.' });
        }

        // ✅ Updated only filePath to use relative path for browser access
        const newKYC = new KYC({
            consignerMobileNo,
            organizationType,
            documentOne: {
                documentType: documentOneType,
                filePath: `uploads/${req.files['documentOne'][0].filename}` // ✅ changed
            },
            documentTwo: {
                documentType: documentTwoType,
                filePath: `uploads/${req.files['documentTwo'][0].filename}` // ✅ changed
            }
        });

        await newKYC.save();
        res.status(201).json({ message: 'KYC submitted successfully!', data: newKYC });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating KYC record' });
    }
};



// ✅ Get All KYC Entries
exports.getAllKYC = async (req, res) => {
    try {
        const allKycEntries = await KYC.find().sort({ createdAt: -1 });
        res.status(200).json({ message: 'All KYC records fetched', data: allKycEntries });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching KYC records' });
    }
};

// ✅ Update KYC Status
exports.updateKYCStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = ['Pending', 'Applied', 'Approved', 'Rejected'];
    const formattedStatus = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

    if (!allowedStatus.includes(formattedStatus)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const updatedKYC = await KYC.findByIdAndUpdate(
      id,
      { status: formattedStatus },
      { new: true }
    );

    if (!updatedKYC) {
      return res.status(404).json({ message: 'KYC not found' });
    }

    res.status(200).json({ message: 'KYC status updated', data: updatedKYC });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating KYC status' });
  }
};

