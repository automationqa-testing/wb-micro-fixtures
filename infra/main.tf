# TDL-74 Check 1 fixture: one minimal Terraform resource.
# checkov and kics both read this file. It is never applied: no provider credentials, no backend.
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

resource "aws_s3_bucket" "fixture" {
  bucket = "wb-py-micro-fixture-bucket"
}
