import { Link } from "react-router-dom";
import { 
  FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileExcel, 
  FaCompress, FaFileImage, FaWrench, FaHtml5, 
  FaLock, FaUnlock 
} from "react-icons/fa";
import { AiOutlineScissor } from "react-icons/ai";
import { MdOutlineFindInPage, MdEditDocument, MdCrop, MdRotate90DegreesCcw } from "react-icons/md";
import { RiPagesLine, RiLockPasswordFill } from "react-icons/ri";
import { BiText } from "react-icons/bi";
import { TbResize, TbScale } from "react-icons/tb";
import { GiWaterDrop } from "react-icons/gi";
import { SiConvertio } from "react-icons/si"; // 🔄 conversion icon
import Footer from "../components/Footer";

import "../styles/Homepage.css";

export default function Homepage() {
  const tools = [
    { title: "Merge PDF", icon: <FaFilePdf />, path: "/mergepdf", color: "#3ef537ff" },
    { title: "Split PDF", icon: <FaFilePdf />, path: "/split", color: "#ff3c3cff" },
    { title: "Compress PDF", icon: <FaCompress />, path: "/compress", color: "#f19e38ff" },
    { title: "PDF to Word", icon: <FaFileWord />, path: "/pdf-to-word", color: "#4772fdff" },
    { title: "PDF to PowerPoint", icon: <FaFilePowerpoint />, path: "/pdf-to-ppt", color: "#ff6f1c" },
    { title: "PDF to Excel", icon: <FaFileExcel />, path: "/pdf-to-excel", color: "#1ca237" },
    { title: "Word to PDF", icon: <FaFileWord />, path: "/word-to-pdf", color: "#2a5dff" },
    { title: "PowerPoint to PDF", icon: <FaFilePowerpoint />, path: "/ppt-to-pdf", color: "#ff6f1c" },
    { title: "Excel to PDF", icon: <FaFileExcel />, path: "/excel-to-pdf", color: "#1ca237" },
    { title: "PDF to Image", icon: <FaFileImage />, path: "/pdf-to-image", color: "#c41fff" },
    { title: "Remove Pages", icon: <AiOutlineScissor />, path: "/remove-pages", color: "#ff007f" },
    { title: "Extract Pages", icon: <MdOutlineFindInPage />, path: "/extract-pages", color: "#008080" },
    { title: "Organize PDF", icon: <RiPagesLine />, path: "/organize-pdf", color: "#0066cc" },
    { title: "Repair PDF", icon: <FaWrench />, path: "/repair-pdf", color: "#ffb400" },
    { title: "OCR (Text from PDF)", icon: <BiText />, path: "/ocr", color: "#c202c2ff" },
    { title: "HTML to PDF", icon: <FaHtml5 />, path: "/html-to-pdf", color: "#e34c26" },

    // ✅ Existing new tools
    { title: "Rotate PDF", icon: <FaFilePdf />, path: "/rotate", color: "#f5602aff" },
    { title: "Add Watermark", icon: <GiWaterDrop />, path: "/addwatermark", color: "#4682b4" },
    { title: "Remove Watermark", icon: <GiWaterDrop />, path: "/removewatermark", color: "#20b2aa" },
    { title: "Crop PDF", icon: <MdCrop />, path: "/crop-pdf", color: "#daa520" },
    { title: "Edit PDF", icon: <MdEditDocument />, path: "/edit-pdf", color: "#ff1493" },
    { title: "Unlock PDF", icon: <FaUnlock />, path: "/unlock-pdf", color: "#ff6347" },
    { title: "Protect PDF", icon: <FaLock />, path: "/protect-pdf", color: "#2f4f4f" },
    { title: "Resize Image", icon: <TbResize />, path: "/resize-image", color: "#00bfff" },
    { title: "Scale Image", icon: <TbScale />, path: "/scale-image", color: "#7b68ee" },
    { title: "Generate Password", icon: <RiLockPasswordFill />, path: "/generate-password", color: "#ff69b4" },

    // ✅ New Image Tools
    { title: "rotate-image", icon: <MdRotate90DegreesCcw />, path: "/rotate-image", color: "#ff8c00" },
    { title: "PNG to JPG", icon: <SiConvertio />, path: "/png-jpg", color: "#32cd32" },
    { title: "JPG to PNG", icon: <SiConvertio />, path: "/jpg-png", color: "#ff1493" },
    { title: "Add Watermark on Image", icon: <GiWaterDrop />, path: "/addwatermark-image", color: "#1e90ff" },
    { title: "Compress Image", icon: <FaCompress />, path: "/compress-image", color: "#ff4500" },
  ];

  return (
    <>
      <div className="homepage">
        <h1 className="homepage-title">Hello, let's get start</h1>
        <div className="card-grid">
          {tools.map((tool, index) => (
            <Link to={tool.path} className="tool-card" key={index} style={{ borderColor: tool.color }}>
              <div className="tool-icon" style={{ color: tool.color }}>{tool.icon}</div>
              <h3>{tool.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
