"""Settings for the TDL-162 / TDL-292 / TDL-294 retest.

FAKE TEST VALUES ONLY. These were generated at random for a scanner test.
They are not credentials of any account and must never be replaced by real ones.
"""

aws_access_key_id = "AKIAQNFWMKH5A7VUEEKH"  # fake, test only
aws_secret_access_key = "kRm1spBnRh9+DlnT+qTHgt3tNON3035o1AqV6Ln4"  # fake, test only

password = "mMfNUswhQ6oHYSemO5fm"  # fake, test only


def connection_settings():
    """Return the (fake) settings as a dict."""
    return {"key_id": aws_access_key_id, "password": password}
