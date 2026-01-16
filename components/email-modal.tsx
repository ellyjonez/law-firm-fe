import React from 'react';
import {
  Box,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  Button,
  useDisclosure,
  Text,
  useColorMode
} from '@chakra-ui/react';
import { EmailIcon } from '@chakra-ui/icons';
import siteConfig from "site.config";

interface EmailModalProps {
  emailAddress: string;
  attorneyName: string;
  disclaimerText?: string;
}

export function EmailModal({ emailAddress, attorneyName, disclaimerText = '' }: EmailModalProps) {
  const { colorMode } = useColorMode();
  const bgColor = {
    light: "berkeleyBlue.50",
    dark: "blue.900",
  };
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleAccept = () => {
    window.location.href = `mailto:${emailAddress}`;
    onClose();
  };

  return (
    <>
      <Button leftIcon={<EmailIcon />} onClick={onOpen}>Email {attorneyName}</Button>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent backgroundColor={bgColor[colorMode]}>
          <ModalHeader>Email Disclaimer</ModalHeader>
          <ModalBody>
            <Box
              className="prose"
              dangerouslySetInnerHTML={{ __html: disclaimerText || '' }}
            />
          </ModalBody>

          <ModalFooter>
            <Button
              variant="solid"
              fontFamily="sans-serif"
              fontWeight="normal"
              colorScheme="caribbeanCurrent"
              mr={3}
              onClick={handleAccept}
            >
              Accept Terms
            </Button>
            <Button
              variant="ghost"
              fontFamily="sans-serif"
              fontWeight="normal"
              onClick={onClose}
            >
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

export default EmailModal;