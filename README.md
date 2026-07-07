# Mobilne aplikacje sieciowe

Repozytorium zawiera rozwiązanie zadania z sekcji #3: Mobilne aplikacje sieciowe.

## Cel zadania

Celem aplikacji jest pokazanie podstawowej komunikacji aplikacji mobilnej z serwerem REST API.

Aplikacja:

- pobiera dane z serwera metodą GET,
- wyświetla dane w interfejsie aplikacji,
- wysyła nowe dane metodą POST,
- obsługuje stan ładowania,
- obsługuje błędy połączenia i błędne odpowiedzi HTTP.

## Wykorzystane API

Aplikacja korzysta z zasobu:

https://jsonplaceholder.typicode.com/posts

## Funkcje aplikacji

- automatyczne pobieranie listy postów po uruchomieniu aplikacji,
- wyświetlanie postów w komponencie FlatList,
- prezentacja pól: id, title, body,
- formularz dodawania nowego posta,
- pola formularza: title, body, userId,
- wysyłanie danych jako JSON metodą POST,
- wyświetlanie odpowiedzi serwera po poprawnym zapisie,
- czyszczenie formularza po wysłaniu danych,
- obsługa błędów z użyciem try/catch,
- sprawdzanie poprawności odpowiedzi serwera przez response.ok.

## Technologie

- React Native
- Expo
- JavaScript
- fetch
- useState
- useEffect
- FlatList
- TextInput
- Button
- StyleSheet

## Uruchomienie projektu

1. Zainstaluj zależności:

   npm install

2. Uruchom aplikację w przeglądarce:

   npm run web

## Informacja

API JSONPlaceholder jest API testowym. Dane wysłane metodą POST nie są zapisywane na stałe na serwerze.
