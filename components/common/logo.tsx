import Image from "next/image";

const Logo = () => {
  return (
    <div className="shrink-0">
      <Image
        height={160}
        width={160}
        src={"/assets/images/fleet-stack-logo.png"}
        alt="logo"
      />
    </div>
  );
};

export default Logo;
