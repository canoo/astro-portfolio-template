import React from "react";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
} from "@material-tailwind/react";
// Note: Material-Tailwind does not have a built-in toast. We will use a simple alert for now.
import copy from 'copy-to-clipboard';

const MY_EMAIL = "hello@codelogiic.com";

export function EmailDropdown() {

  const handleCopy = () => {
    copy(MY_EMAIL);
    alert('Email copied to clipboard!');
  };

  const handleOpen = () => {
    window.location.href = `mailto:${MY_EMAIL}`;
  };

  return (
    <Menu>
      <MenuHandler>
        <button className="underline decoration-dotted hover:decoration-solid transition ease-in-out duration-300">
          email
        </button>
      </MenuHandler>
      <MenuList>
        <MenuItem onClick={handleCopy}>Copy Email</MenuItem>
        <MenuItem onClick={handleOpen}>Open Email Client</MenuItem>
      </MenuList>
    </Menu>
  );
}