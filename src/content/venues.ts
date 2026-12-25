import type { Venue } from "./types";

export const VENUES: Record<string, Venue> = {
  "prakash-mandap": {
    id: "prakash-mandap",
    name: "Prakash Mandap and Conference Hall",
    areaLabel: "Murbil, Jajpur, Odisha",
    publicAddress: "Q95P+HWM, Baruneswar Road, Murbil, Odisha – 755027",
    coordinates: {
      lat: 20.76075963463963,
      lng: 86.38698903160424,
    },
    googleMapsUrl: 'https://maps.app.goo.gl/Kdq5Du8tMo3CAurD6',
    isResidential: false,
    isPublicAddressApproved: true,
  },
  "sindoor-convention": {
    id: "sindoor-convention",
    name: "Sindoor Convention & Residency",
    areaLabel: "Cuttack–Puri Bypass Road, Bhubaneswar, Odisha",
    publicAddress:
      "NH316, Plot No. 1122/225, Cuttack–Puri Bypass Road, Near SR Valley, Bhubaneswar, Odisha – 751002",
    coordinates: {
      lat: 20.256683969569668,
      lng: 85.86692868446923,
    },
    googleMapsUrl: 'https://maps.app.goo.gl/mKj6zDcRY2pmU6mi7',
    facebookUrl: "https://www.facebook.com/sindoorconvention/",
    isResidential: false,
    isPublicAddressApproved: true,
  },
  "groom-haldi-venue": {
    id: "groom-haldi-venue",
    name: "Parbati Palace",
    areaLabel: "Bomikhal, Bhubaneswar, Odisha",
    publicAddress: "Parbati Palace, Bomikhal, Bhubaneswar, Odisha",
    isResidential: true,
    isPublicAddressApproved: true,
    coordinates: {
      lat: 20.283029417019247,
      lng: 85.85519987116437,
    },
    googleMapsUrl: "https://maps.app.goo.gl/Adf2rDH15KJuhc7X7",
  },
  "bride-haldi-venue": {
    id: "bride-haldi-venue",
    name: "Binjharpur, Mohanty Sahi",
    areaLabel: "Binjharpur, Jajpur, Odisha",
    publicAddress: "Near Binjharpur Police Station, Jajpur, Odisha – 755004",
    coordinates: {
      lat: 20.721835643887825,
      lng: 86.40496034539862,
    },
    googleMapsUrl:
      "https://www.google.com/maps?q=20.721835643887825,86.40496034539862",
    isResidential: false,
    isPublicAddressApproved: true,
  },
  "bride-residence": {
    id: "bride-residence",
    name: "Bride's Residence",
    areaLabel: "Kanikapada, Jajpur, Odisha",
    isResidential: true,
    isPublicAddressApproved: false,
    privacyNote:
      "Exact residential address and coordinates are withheld pending explicit family approval.",
  },
};
