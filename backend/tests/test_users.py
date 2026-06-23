def test_create_user(client, sample_user):
    response = client.post("/users/", json=sample_user)
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == sample_user["name"]
    assert data["email"] == sample_user["email"]
    assert data["age"] == sample_user["age"]
    assert data["country"] == sample_user["country"]
    assert "id" in data


def test_create_user_duplicate_email(client, sample_user):
    client.post("/users/", json=sample_user)
    response = client.post("/users/", json=sample_user)
    assert response.status_code == 409


def test_create_user_invalid_email(client, sample_user):
    sample_user["email"] = "correo-invalido"
    response = client.post("/users/", json=sample_user)
    assert response.status_code == 422


def test_create_user_invalid_age(client, sample_user):
    sample_user["age"] = 0
    response = client.post("/users/", json=sample_user)
    assert response.status_code == 422


def test_get_users_empty(client):
    response = client.get("/users/")
    assert response.status_code == 200
    assert response.json() == []


def test_get_users(client, sample_user):
    client.post("/users/", json=sample_user)
    response = client.get("/users/")
    assert response.status_code == 200
    assert len(response.json()) == 1


def test_get_users_search(client, sample_user):
    client.post("/users/", json=sample_user)
    name_fragment = sample_user["name"][:4].lower()
    response = client.get(f"/users/?search={name_fragment}")
    assert response.status_code == 200
    assert len(response.json()) == 1

    response = client.get("/users/?search=inexistente")
    assert response.status_code == 200
    assert len(response.json()) == 0


def test_get_users_filter_country(client, sample_user):
    client.post("/users/", json=sample_user)
    response = client.get(f"/users/?country={sample_user['country']}")
    assert response.status_code == 200
    assert len(response.json()) == 1

    response = client.get("/users/?country=PaisInexistente")
    assert response.status_code == 200
    assert len(response.json()) == 0


def test_delete_user(client, sample_user):
    create_response = client.post("/users/", json=sample_user)
    user_id = create_response.json()["id"]

    response = client.delete(f"/users/{user_id}")
    assert response.status_code == 204

    response = client.get("/users/")
    assert len(response.json()) == 0


def test_delete_user_not_found(client):
    response = client.delete("/users/999")
    assert response.status_code == 404
