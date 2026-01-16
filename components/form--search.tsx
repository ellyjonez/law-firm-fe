import * as React from "react";
import { Flex, Input, InputGroup, InputLeftElement, Button, FormControl, useColorModeValue, VisuallyHidden } from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";

interface FormSearchProps extends React.HTMLProps<HTMLFormElement> { }

export function FormSearch({ className, ...props }: FormSearchProps) {

  const bgColor = useColorModeValue("frenchGray.100", "yinmnBlue.800");

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.target);

    // Redirect to search page.
    window.location.href = `/search?keys=${data.get("keys")}`;
  };

  return (
    <>
      <form onSubmit={onSubmit} {...props}>
        <Flex display="flex" alignItems="center">
          <InputGroup width={{base: "100%", md: "300px", lg:"400px" }}>
            <InputLeftElement pointerEvents="none">
              <SearchIcon />
            </InputLeftElement>
            <Input
              id="keys"
              name="keys"
              required
              type="search"
              fontFamily={"button"}
              fontSize={"lg"}
              placeholder={"Search the site"}
              focusBorderColor="black"
              background={bgColor}
            />
            <VisuallyHidden>Press Enter to perform a search</VisuallyHidden>
          </InputGroup>
          <FormControl display="none">
            <Button type="submit">{"Search"}</Button>
          </FormControl>
        </Flex>
      </form>
    </>
  );
}