import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const emptyForm = {
  product_name: "",
  product_price: "",
  stock: "",
  category: "",
  image: null,
};

const ProductModal = ({ show, onHide, onSubmit, editingProduct }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [preview, setPreview] = useState(null);

  // Synchronize state when editing or closing
  useEffect(() => {
    if (editingProduct && show) {
      setFormData({
        product_name: editingProduct.product_name || "",
        product_price: editingProduct.product_price || "",
        stock: editingProduct.stock || "",
        category: editingProduct.category || "",
        image: null,
      });
      // Show existing image from backend if available
      setPreview(editingProduct.image ? `http://127.0.0.1:8000${editingProduct.image}` : null);
    } else {
      setFormData(emptyForm);
      setPreview(null);
    }
  }, [editingProduct, show]);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file)); // Create local preview
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Cleanup preview URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

 const handleSubmit = async () => {
    const { product_name, product_price, stock, category, image } = formData;

    // Validation
    if (!product_name || !product_price || !stock || !category) {
      alert("សូមបំពេញព័ត៌មានចាំបាច់ទាំងអស់!");
      return;
    }

    const data = new FormData();
    
    // --- ចំណុចត្រូវកែ៖ ប្តូរ Key ឱ្យត្រូវនឹងអ្វីដែល Django Serializer រំពឹងទុក ---
    // ប្រសិនបើក្នុង Django អ្នកប្រើ product_name ត្រូវដាក់ product_name
    data.append("product_name", product_name); 
    data.append("product_price", product_price);
    data.append("stock", stock);
    data.append("category", category); 

    if (image) {
      data.append("image", image);
    }

    await onSubmit(data);
  };

  return (
    <Modal show={show} onHide={onHide} centered backdrop="static">
      <Modal.Header closeButton className="bg-light shadow-sm">
        <Modal.Title className="fw-bold text-primary">
          {editingProduct ? "✏️ កែសម្រួលផលិតផល" : "➕ បន្ថែមផលិតផលថ្មី"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="px-4">
        <Form>
          {/* Image Preview Area */}
          <div className="text-center mb-3">
            <div 
              className="border rounded-4 d-inline-flex align-items-center justify-content-center overflow-hidden bg-light" 
              style={{ width: "120px", height: "120px", borderStyle: "dashed" }}
            >
              {preview ? (
                <img src={preview} alt="Preview" className="w-100 h-100 object-fit-cover" />
              ) : (
                <span className="text-muted small">គ្មានរូបភាព</span>
              )}
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold small text-uppercase">ឈ្មោះផលិតផល</Form.Label>
            <Form.Control 
              name="product_name" // Matched to state key
              value={formData.product_name} 
              onChange={handleChange} 
              placeholder="ឈ្មោះផលិតផល"
              className="rounded-3"
            />
          </Form.Group>

          <div className="row">
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small text-uppercase">តម្លៃ ($)</Form.Label>
                <Form.Control 
                  type="number" 
                  name="product_price" // Matched to state key
                  value={formData.product_price} 
                  onChange={handleChange} 
                  placeholder="តម្លៃផលិតផល"
                  className="rounded-3"
                />
              </Form.Group>
            </div>
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small text-uppercase">ស្តុក</Form.Label>
                <Form.Control 
                  type="number" 
                  name="stock" // Matched to state key
                  value={formData.stock} 
                  onChange={handleChange} 
                  placeholder="ចំនួនស្តុក"
                  className="rounded-3"
                />
              </Form.Group>
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold small text-uppercase">រូបភាពផលិតផល</Form.Label>
            <Form.Control 
              type="file" 
              name="image" 
              onChange={handleChange} 
              accept="image/*"
              className="rounded-3"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold small text-uppercase">ប្រភេទផលិតផល</Form.Label>
            <Form.Select 
              name="category" // Matched to state key
              value={formData.category} 
              onChange={handleChange}
              className="rounded-3"
            >
              <option value="">ជ្រើសរើសប្រភេទ</option>
              <option value="Pizza">Pizza (ភីហ្សា)</option>
              <option value="Burger">Burger (ប័ហ្គឺ)</option>
              <option value="Drink">Drink (ភេសជ្ជៈ)</option>
              <option value="Khmer-Food">Khmer-Food (ម្ហូបខ្មែរ)</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer className="border-0 px-4 pb-4">
        <Button variant="light" className="px-4 rounded-3" onClick={onHide}>
          បោះបង់
        </Button>
        <Button variant="primary" className="px-4 rounded-3 fw-bold" onClick={handleSubmit}>
          {editingProduct ? "រក្សាបច្ចុប្បន្នភាព" : "រក្សាទុកផលិតផល"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProductModal;