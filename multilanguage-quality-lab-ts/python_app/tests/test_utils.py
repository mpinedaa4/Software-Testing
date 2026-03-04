# TODO: Escribe pruebas unitarias para es_palindromo y suma.
# Sugerencias:
# - "radar" -> True, "anita lava la tina" -> True, "python" -> False, "" -> True, "Radar" -> True
# - suma(2,3) -> 5; suma(0,5) -> 5; suma(-2,3) -> 1
from python_app.utils import suma


def test_suma_positivos():
    assert suma(2, 3) == 5

def test_suma_cero():
    assert suma(0, 5) == 5

def test_suma_negativos():
    assert suma(-2, 3) == 1
