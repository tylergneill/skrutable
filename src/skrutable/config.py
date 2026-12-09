from skrutable.utils import load_definitions

def load_config_dict_from_json_file():
	"""Return the library's settings from definitions/config.json, which the JS library reads too."""
	return load_definitions('config.json')
