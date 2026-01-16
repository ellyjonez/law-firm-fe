import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal";
import React, { useState, useEffect } from "react";
import NextLink from 'next/link';
import {
  Button,
  Heading,
  Link,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useBreakpointValue,
  useColorModeValue,
  VStack
} from "@chakra-ui/react";
import { TaxonomyTermIndustriesTab } from "components/taxonomy-term--industries--tab";

interface TabData {
  articles: DrupalNode[];
  outcomes: DrupalNode[];
  agencies: DrupalTaxonomyTerm[];
  topics: DrupalTaxonomyTerm[];
}

interface HomeTabsProps {
  tabTerms: DrupalTaxonomyTerm[];
  dataForTabs: TabData[];
}

interface TabStyles {
  width: string;
  marginRight?: number;
  marginLeft?: number;
  marginTop?: number;
  borderRadius?: string;
  shadow?: string;
  _hover: { bg: string };
  _active: { bg: string };
  _focus: { bg: string };
  fontSize: string;
  backgroundColor: string;
  zIndex: string;
  padding?: number;
  bg?: string;
  boxShadow?: string;
}

export const HomeTabs: React.FC<HomeTabsProps> = ({ tabTerms, dataForTabs }) => {
  const [tabIndex, setTabIndex] = useState(0);

  useEffect(() => {
    const savedTabIndex = window.localStorage.getItem('activeTabIndex');
    if (savedTabIndex) {
      setTabIndex(Number(savedTabIndex));
    }
  }, []);

  const handleTabsChange = (index: number) => {
    setTabIndex(index);
    window.localStorage.setItem('activeTabIndex', String(index));
  };

  const selectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.800");
  const unselectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.700");
  const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");

  const baseStyles: TabStyles = {
    width: "100%",
    marginRight: 0,
    marginLeft: 0,
    marginTop: 0,
    _hover: { bg: hoverTabBg },
    _active: { bg: selectedTabBg },
    _focus: { bg: selectedTabBg },
    fontSize: 'xs',
    backgroundColor: selectedTabBg,
    zIndex: "0",
    padding: 2
  };

  const mdStyles: TabStyles = {
    width: "100%",
    marginRight: 2,
    marginLeft: 3,
    marginTop: 2,
    borderRadius: "md",
    shadow: "md",
    _hover: { bg: hoverTabBg },
    _active: { bg: selectedTabBg },
    _focus: { bg: selectedTabBg },
    fontSize: 'md',
    backgroundColor: selectedTabBg,
    zIndex: "0",
    padding: 4
  };

  const tabStyles = useBreakpointValue({ base: baseStyles, md: mdStyles });

  return (
    <Tabs isFitted onChange={handleTabsChange} isLazy>
      <TabList display="flex" justifyContent="space-between">
        {tabTerms.map((term, index) => {
          const currentTabStyles: TabStyles = {
            ...(tabStyles || baseStyles),
            bg: tabIndex === index ? selectedTabBg : unselectedTabBg,
            boxShadow: tabIndex === index ? "md" : "lg"
          };

          return (
            <Tab key={index} {...currentTabStyles}>
              <VStack padding={currentTabStyles.padding || 2}>
                <Heading as="h2" size={currentTabStyles.fontSize as any}>
                  {term.name}
                </Heading>
              </VStack>
            </Tab>
          );
        })}
      </TabList>
      <TabPanels marginTop={"-10px"}>
        {tabTerms.map((term, index) => (
          <TabPanel
            padding={8}
            key={index}
            bg={tabIndex === index ? selectedTabBg : unselectedTabBg}
          >
            <VStack align="stretch" w="full">
              <TaxonomyTermIndustriesTab term={term} data={dataForTabs[index]} />
              <Button>
                <Link as={NextLink} href={term.path.alias}>
                  More on {term.name}
                </Link>
              </Button>
            </VStack>
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};