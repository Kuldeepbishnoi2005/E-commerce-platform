import { ClipLoader } from 'react-spinners';

const Loader = ({ size = 50 }) => {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <ClipLoader color="#0ea5e9" size={size} />
    </div>
  );
};

export default Loader;