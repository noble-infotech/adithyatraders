# Fallback MySQL driver:
# Django uses "mysqlclient". If it cannot be installed on your computer,
# run  `pip install pymysql`  and this makes Django use PyMySQL instead.
try:
    import MySQLdb  # noqa: F401  (mysqlclient)
except ImportError:
    try:
        import pymysql

        pymysql.version_info = (2, 2, 1, "final", 0)  # satisfy Django's version check
        pymysql.install_as_MySQLdb()
    except ImportError:
        pass
