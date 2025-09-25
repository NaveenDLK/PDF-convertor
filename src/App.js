import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";

// tool pages
import MergePdfPage from "./pages/MergePdfPage";
 import SplitPdfPage from "./pages/SplitPdfPage";
 import CompressPdfPage from "./pages/CompressPdfPage";
 import PdfToWordPage from "./pages/PdfToWordPage";
 import PdfToPptPage from "./pages/PdfToPptPage";
 import PdfToExcelPage from "./pages/PdfToExcelPage";
 import WordToPdfPage from "./pages/WordToPdfPage";
 import PptToPdfPage from "./pages/PptToPdfPage";
 import ExcelToPdfPage from "./pages/ExcelToPdfPage";
 import PdfToImagePage from "./pages/PdfToImagePage";
 import RemovePagesPage from "./pages/RemovePagesPage";
import ExtractPagePages from "./pages/ExtractPagePages";
import OrganizePdfPage from "./pages/OrganizedPdfPage";
import RepairPdfPage from "./pages/RepairPdfPage";
import OcrPdfPage from "./pages/OcrPdfPage";
import HtmlToPdfPage from "./pages/HtmlToPdfPage";
import RotatePdfPage from "./pages/RotatePdfPage";
import AddWatermarkPage from "./pages/AddWatermarkPage";
import RemoveWatermarkPage from "./pages/RemoveWatermarkPage";
import CropPdfPage from "./pages/CropPdfPage";
import EditPdfTextPage from "./pages/EditPdfTextPage";
import ProtectPdfPage from "./pages/ProtectPdfPage";
import UnlockPdfPage from "./pages/UnloackPdfPage";
import ResizeImagePage from "./pages/ResizeImagePage";
import ScaleImagePage from "./pages/ScaleImagePage";
import Footer from "./components/Footer";
import GeneratePasswordPage from "./pages/GeneratePasswordPage";
import RotateImagePage from "./pages/RotateImagePage";
import CompressImagePage from "./pages/CompressImagePage";
import PngToJpgPage from "./pages/PngToJpgPage";
import JpgToPngPage from "./pages/JpgToPngPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/signup" element={<Signup />} />

        {/* individual routes */}
        <Route path="/mergepdf" element={<MergePdfPage/>} />
       <Route path="/split" element={<SplitPdfPage />} />
        <Route path="/compress" element={<CompressPdfPage />} />
         <Route path="/pdf-to-word" element={<PdfToWordPage />} />
        <Route path="/pdf-to-ppt" element={<PdfToPptPage />} />
       <Route path="/pdf-to-excel" element={<PdfToExcelPage />} />
         <Route path="/word-to-pdf" element={<WordToPdfPage />} />
       <Route path="/ppt-to-pdf" element={<PptToPdfPage />} />
        <Route path="/excel-to-pdf" element={<ExcelToPdfPage />} />
        <Route path="/pdf-to-image" element={<PdfToImagePage />} />
         <Route path="/remove-pages" element={<RemovePagesPage />} />
       <Route path="/extract-pages" element={<ExtractPagePages />} />
       <Route path="/organize-pdf" element={<OrganizePdfPage />} />
       <Route path="/repair-pdf" element={<RepairPdfPage />} />
       <Route path="/ocr" element={<OcrPdfPage />} />
         <Route path="/html-to-pdf" element={<HtmlToPdfPage />} />
         <Route path="/rotate" element={<RotatePdfPage/>}/>
         <Route path="/addwatermark" element={<AddWatermarkPage/>}/>
         <Route path="/removewatermark" element={<RemoveWatermarkPage/>}/>
         <Route path="/crop-pdf" element={<CropPdfPage/>}/>
         <Route path="/edit-pdf" element={<EditPdfTextPage/>}/>
         <Route path="/protect-pdf" element={<ProtectPdfPage/>}/>
         <Route path="/unlock-pdf" element={<UnlockPdfPage/>}/>
         <Route path="/resize-image" element={<ResizeImagePage/>}/>
         <Route path="/scale-image" element={<ScaleImagePage/>}/>
         <Route path="/generate-password" element={<GeneratePasswordPage/>}/>
         <Route path="/rotate-image" element={<RotateImagePage/>}/>
         <Route path="/compress-image" element={<CompressImagePage/>}/>
         <Route path="/png-jpg" element={<PngToJpgPage/>}/>
         <Route path="/jpg-png" element={<JpgToPngPage/>}/>
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
