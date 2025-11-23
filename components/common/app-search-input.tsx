import React from "react";
import { Input } from "../ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Search } from "lucide-react";

const AppSearchInput = () => {
  return (
    <div className="w-full md:max-w-md">
      <InputGroup>
        <InputGroupInput placeholder="Search orders, customers, services..." />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export default AppSearchInput;
