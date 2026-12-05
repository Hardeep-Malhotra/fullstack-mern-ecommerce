import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
    </div>
  );
};

export default Loader;
