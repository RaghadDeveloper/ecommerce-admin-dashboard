import Button from "./Button";
import Modal from "./Modal";
import ProductEditorForm from "./ProductEditorForm";

const CreateProduct = () => {
  return (
    <div className="flex items-center justify-end gap-4 flex-wrap">
      <Modal>
        <Modal.Open opens="add-product">
          <Button variation="primary">+ Add product</Button>
        </Modal.Open>
        <Modal.Window name="add-product">
          <ProductEditorForm />
        </Modal.Window>
      </Modal>
    </div>
  );
};

export default CreateProduct;
