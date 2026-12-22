# TDL-294: a FAKE key pair written into a Terraform provider block, so checkov and kics
# have a secret-related finding. Fake, test only; this file is never applied.
provider "aws" {
  region     = "us-east-1"
  access_key = "AKIAQNFWMKH5A7VUEEKH"                     # fake, test only
  secret_key = "kRm1spBnRh9+DlnT+qTHgt3tNON3035o1AqV6Ln4" # fake, test only
}
