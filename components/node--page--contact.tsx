import React, { useState } from "react";
import { DrupalNode, DrupalBlock } from "next-drupal"
import { GoogleReCaptchaProvider, GoogleReCaptcha } from 'react-google-recaptcha-v3'
import siteConfig from "site.config"
import {
  Alert, 
  AlertIcon,
  Box,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  Select,
  Container,
  Heading,
  Image,
  Text,
  SimpleGrid,
  useColorModeValue,
  Divider,
  VStack
} from "@chakra-ui/react";
import { absoluteUrl } from "lib/utils";

const metaItems = [{
  title: `Contact Us | ${siteConfig.name}`,
  description: "Request a consultation regarding California Administrative Law needs.",
},
];


interface ContactPageProps  {
  node: DrupalNode;
  footerAddress
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA_SITE_KEY as string;

export function NodeContactPage({ node, footerAddress }: ContactPageProps) {

  const subtitle = node.field_subtitle?.value;
  let imageUrl;
  if (node.field_media_image?.field_media_image?.uri) {
    imageUrl = absoluteUrl(node.field_media_image.field_media_image.uri.url);
  }

  type FormState = {
    name: string;
    email: string;
    phone: string;
    agency: string;
    reason: string;
    message: string;
  };

  type ErrorState = {
    name?: string;
    email?: string;
    phone?: string;
    agency?: string;
    reason?: string;
    message?: string;
  };

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({ name: "", email: "", reason: "", phone: "", agency: "", message: "" });
  const [showFields, setShowFields] = useState<string>("false");
  const [showAgencyField, setShowAgencyField] = useState(false);
  const [errors, setErrors] = useState<ErrorState>({});
  const [submitError, setSubmitError] = useState("");
  const [recaptchaValue, setRecaptchaValue] = useState(null);

  const handleRecaptcha = (value) => {
    setRecaptchaValue(value);
  };

  const bgColor = useColorModeValue("frenchGray.50", "yinmnBlue.800");
  const formFieldBgColor = useColorModeValue("white", "richBlack.300");
  const formFieldTextColor = useColorModeValue("black", "white");

  const footerAddressBody = footerAddress.body;

  // set up google map embed
  // Generic map placeholder - replace with your own Google Maps embed URL
  const googleMapEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4!3d37.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ3JzI0LjAiTiAxMjLCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus";
  const googleMapEmbedIframe = `<iframe src="${googleMapEmbed}" style="width: 100%; height: 400px; max-width: 100%;  border:0;" allowfullscreen="" loading="lazy"></iframe>`;

  // Function to validate email
  function validateEmail(email) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  // Function to validate phone number
  function validatePhone(phone) {
    if (!phone) return true; // If no phone number is entered, consider it valid
    var re = /^\D?(\d{3})\D?\D?(\d{3})\D?(\d{4})$|^\D?(\d{1})\D?(\d{3})\D?\D?(\d{3})\D?(\d{4})$/;
    return re.test(phone);
  }


  const validateForm = () => {
    const newErrors: ErrorState = {};
    if (!form.name) newErrors.name = "Name is required.";
    if (!form.email || !validateEmail(form.email)) newErrors.email = "Valid email is required.";
    if (!validatePhone(form.phone)) newErrors.phone = "Valid phone number is required.";
    if (!form.reason) newErrors.reason = "Reason is required.";
    if (!form.message) newErrors.message = "Description of legal matter is required.";
    setErrors(prevErrors => {
      return { ...prevErrors, ...newErrors };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));

    // Show fields based on reason
    if (name === "reason") {
      if (value === "education") {
        setShowFields("false");
      } else {
        setShowFields("fields");
      }
    }

    if (name === "reason") {
      if (value === "admin_law") {
        setShowAgencyField(true);  // Show the 'agency' field
      } else {
        setShowAgencyField(false); // Hide the 'agency' field
      }
    }

    // Validate right here
    const newErrors = { ...errors };
    if (name === "name" && !value) {
      newErrors.name = "Name is required.";
    } else {
      delete newErrors.name;
    }

    if (name === "email" && (!value || !validateEmail(value))) {
      newErrors.email = "Valid email is required.";
    } else {
      delete newErrors.email;
    }

    if (name === "phone" && value && !validatePhone(value)) {
      newErrors.phone = "Valid phone number is required.";
    } else {
      delete newErrors.phone;
    }

    if (name === "reason") {
      if (value === "education") {
        setShowFields("education_message");
      } else {
        setShowFields("fields");
      }
    }

    if (name === "message" && !value) {
      newErrors.message = "Message is required.";
    } else {
      delete newErrors.message;
    }

    setErrors(newErrors);
  };

  const allFieldsFilled = Object.entries(form).every(([key, value]) => {
    if (key === "agency" && !showAgencyField) return true;
    if (key === "phone") return true;  // Always consider the phone field as filled
    return value !== "";
  }) && recaptchaValue;

  const noErrors = Object.keys(errors).length === 0;

  async function handleSubmit(event) {
    event.preventDefault()
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}/webform_rest/submit`,
      {
        method: "POST",
        body: JSON.stringify({
          webform_id: "contact",
          name: event.target.name.value,
          email: event.target.email.value,
          phone_number: event.target.phone.value,
          agency: event.target.agency ? event.target.agency.value : null,
          reason: event.target.reason.value,
          message: event.target.message.value,
          recaptchaValue 
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.ok) {
      setIsSubmitted(true);
      setSubmitError(""); 
      window.scrollTo(0, 0); 
    }
    else {
      setSubmitError("There was a problem submitting the form. Please try again later or contact us by another means.");
    }
  }

  return (
    <VStack spacing={2} align="stretch" w="full">
      {imageUrl && (
        <Box w="full" h={{ base: "150px", md: "250px" }} overflow="hidden">
          <Image src={imageUrl} alt="Decorative banner" width="100%" height="100%" objectFit="cover" />
        </Box>
      )}
      <Container maxW="container.xl" my={10}>
        <Heading as="h1" size="xl" textTransform={'uppercase'}>{node.title}</Heading>
        {subtitle && (
          <Heading as="h2" size="lg">{subtitle}</Heading>
        )}
        <SimpleGrid columns={[1, 2]} spacing={8} templateColumns={["1fr", "2fr 1fr"]}>
        <Box marginTop={4}>
          {node.body && (
            <Box
              dangerouslySetInnerHTML={{ __html: node.body?.processed }}
              className="prose"
            />
          )}
          <Box padding={4} backgroundColor={bgColor} minHeight={"20rem"}>
            {submitError && (
              <Alert status="error" mb={8}>
                <AlertIcon />
                {submitError}
              </Alert>
            )}
            {
              isSubmitted ? (
                <Alert status="success">
                  <AlertIcon />
                  Thank you for contacting us. Your message has been submitted. You will be emailed a copy of the message. <br /><br />
                  If you do not hear from us by the end of the next business day, please call.
                </Alert>
              ) : (
                <form onSubmit={handleSubmit}>

                      <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>

                      <FormControl fontFamily={"sans-serif"} id="reason" mb={4} isInvalid={!!errors.reason}>
                      <FormLabel fontWeight={"bold"}> Reason for Contacting Us</FormLabel>
                      <Select backgroundColor={formFieldBgColor} textColor={formFieldTextColor} name="reason" defaultValue="" onChange={handleInputChange}>
                        <option value="" disabled>Please choose...</option>
                        <option value="admin_law">Administrative Law</option>
                        <option value="education">Education Law</option>
                        <option value="litigation">Litigation</option>
                        <option value="business">Business Law</option>
                        <option value="other">Something else</option>
                      </Select>
                      {errors.reason && <Text fontSize="sm" color="red.500">{errors.reason}</Text>}
                    </FormControl>

                    {showFields === "education_message" && (
                      <Box>
                        <Text>We are sorry, but the firm is no longer consulting on matters involving Education Law.</Text>
                      </Box>
                    )}

                    {/* Conditional rendering for other fields */}
                    {showFields === "fields" && (
                      <>
                        <FormControl fontFamily={"sans-serif"} id="name" mb={4} isInvalid={!!errors.name}>
                          <FormLabel fontWeight={"bold"}>Name</FormLabel>
                          <Input backgroundColor={formFieldBgColor} textColor={formFieldTextColor} type="text" name="name" onChange={handleInputChange} />
                          {errors.name && <Text fontSize="sm" color="red.500">{errors.name}</Text>}
                        </FormControl>

                        <FormControl fontFamily={"sans-serif"} id="email" mb={4} isInvalid={!!errors.email}>
                          <FormLabel fontWeight={"bold"}>Email</FormLabel>
                          <Input backgroundColor={formFieldBgColor} textColor={formFieldTextColor} type="email" name="email" onChange={handleInputChange} />
                          {errors.email && <Text fontSize="sm" color="red.500">{errors.email}</Text>}
                        </FormControl>

                        <FormControl fontFamily={"sans-serif"} id="phone" mb={4} isInvalid={!!errors.phone}>
                          <FormLabel fontWeight={"bold"}>Phone Number</FormLabel>
                          <Input backgroundColor={formFieldBgColor} textColor={formFieldTextColor} type="phone" name="phone" onChange={handleInputChange} />
                          {errors.phone && <Text fontSize="sm" color="red.500">{errors.phone}</Text>}
                        </FormControl>

                          {showAgencyField && (
                            <FormControl fontFamily={"sans-serif"} id="agency" mb={4} isInvalid={!!errors.agency}>
                              <FormLabel fontWeight={"bold"}>Licensing Agency Involved</FormLabel>
                              <Input backgroundColor={formFieldBgColor} textColor={formFieldTextColor} type="text" name="agency" onChange={handleInputChange} />
                              {errors.agency && <Text fontSize="sm" color="red.500">{errors.agency}</Text>}
                            </FormControl>
                          )}

                        <FormControl fontFamily={"sans-serif"} id="message" mb={4} isInvalid={!!errors.message}>
                          <FormLabel fontWeight={"bold"}>Short Description of Legal Issue</FormLabel>
                          <Textarea backgroundColor={formFieldBgColor} textColor={formFieldTextColor} name="message" onChange={handleInputChange} />
                          {errors.message && <Text fontSize="sm" color="red.500">{errors.message}</Text>}
                        </FormControl>

                        <Text fontSize="sm" mb={4}>
                              Do not enter confidential information into this form.
                        </Text>

                        <GoogleReCaptcha onVerify={handleRecaptcha} />
                        <Button mt={4} type="submit" variant="solid" fontFamily="sans-serif" fontWeight="normal" colorScheme="caribbeanCurrent" isDisabled={!allFieldsFilled || !noErrors}>
                          Submit
                        </Button>
                      </>
                    )}
                    </GoogleReCaptchaProvider>
                </form>
              )
            }
          </Box>
        </Box>
        <Box>
          <Box>
            <div dangerouslySetInnerHTML={{ __html: googleMapEmbedIframe }} />
          </Box>
          <Heading as="h4" marginTop={6} fontSize={"lg"} mb={5}>{siteConfig.name}</Heading>
            {footerAddressBody && (
              <Box
                width="100%"
                dangerouslySetInnerHTML={{ __html: footerAddressBody }}
              />
            )}
        </Box>
        </SimpleGrid>
      </Container>
    </VStack>
  );
}





