import React, { useState, useEffect } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAppContext } from "../hooks/useAppContext";
import { Button, Card, Input, Select, Badge } from "../components/ui";
import type { Address } from "../types";

export const Profile: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: state.user.name,
    email: state.user.email,
  });

  useEffect(() => {
    document.title = "Profile - TechStore";
  }, []);

  const [newAddress, setNewAddress] = useState<Omit<Address, "id">>({
    type: "Home",
    street: "",
    city: "",
    state: "",
    zip: "",
    isDefault: false,
  });

  const handleAddAddress = () => {
    if (
      !newAddress.street ||
      !newAddress.city ||
      !newAddress.state ||
      !newAddress.zip
    ) {
      toast.error("Please fill in all address fields");
      return;
    }

    const address: Address = {
      ...newAddress,
      id: Date.now(),
    };

    dispatch({
      type: "ADD_ADDRESS",
      payload: address,
    });

    toast.success("Address added successfully! ✅");

    setNewAddress({
      type: "Home",
      street: "",
      city: "",
      state: "",
      zip: "",
      isDefault: false,
    });
    setShowAddAddress(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center mb-8">
        <button
          onClick={() => navigate("/")}
          className="mr-4 p-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>
          <div className="space-y-4">
            <Input
              label="Full Name"
              value={isEditingProfile ? editedUser.name : state.user.name}
              onChange={(e) =>
                isEditingProfile &&
                setEditedUser({ ...editedUser, name: e.target.value })
              }
              readOnly={!isEditingProfile}
              className={!isEditingProfile ? "bg-gray-50" : ""}
            />
            <Input
              label="Email"
              value={isEditingProfile ? editedUser.email : state.user.email}
              onChange={(e) =>
                isEditingProfile &&
                setEditedUser({ ...editedUser, email: e.target.value })
              }
              readOnly={!isEditingProfile}
              className={!isEditingProfile ? "bg-gray-50" : ""}
            />
            <div className="flex space-x-2">
              {!isEditingProfile ? (
                <Button
                  variant="secondary"
                  onClick={() => setIsEditingProfile(true)}
                >
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    onClick={() => {
                      dispatch({
                        type: "EDIT_PROFILE",
                        payload: editedUser,
                      });
                      setIsEditingProfile(false);
                      toast.success("Profile updated successfully! ✅");
                    }}
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setEditedUser({
                        name: state.user.name,
                        email: state.user.email,
                      });
                      setIsEditingProfile(false);
                    }}
                  >
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Addresses</h2>
            <Button
              size="sm"
              onClick={() => setShowAddAddress(!showAddAddress)}
            >
              <Plus className="h-4 w-4" />
              Add Address
            </Button>
          </div>

          <div className="space-y-4">
            {state.user.addresses.map((address) => (
              <div key={address.id} className="border rounded-lg p-4 relative">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">{address.type}</h3>
                  {address.isDefault && (
                    <Badge variant="success">Default</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  {address.street}
                  <br />
                  {address.city}, {address.state} {address.zip}
                </p>
              </div>
            ))}
          </div>

          {showAddAddress && (
            <div className="mt-6 border-t pt-6">
              <h3 className="font-medium mb-4">Add New Address</h3>
              <div className="space-y-4">
                <Select
                  label="Address Type"
                  value={newAddress.type}
                  onChange={(e) =>
                    setNewAddress({ ...newAddress, type: e.target.value })
                  }
                >
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </Select>

                <Input
                  label="Street Address"
                  value={newAddress.street}
                  onChange={(e) =>
                    setNewAddress({ ...newAddress, street: e.target.value })
                  }
                  placeholder="123 Main Street"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    value={newAddress.city}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, city: e.target.value })
                    }
                    placeholder="New York"
                  />
                  <Input
                    label="State"
                    value={newAddress.state}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, state: e.target.value })
                    }
                    placeholder="NY"
                  />
                </div>

                <Input
                  label="ZIP Code"
                  value={newAddress.zip}
                  onChange={(e) =>
                    setNewAddress({ ...newAddress, zip: e.target.value })
                  }
                  placeholder="10001"
                />

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={newAddress.isDefault}
                    onChange={(e) =>
                      setNewAddress({
                        ...newAddress,
                        isDefault: e.target.checked,
                      })
                    }
                    className="mr-2"
                  />
                  <label htmlFor="isDefault" className="text-sm">
                    Set as default address
                  </label>
                </div>

                <div className="flex space-x-4">
                  <Button onClick={handleAddAddress}>
                    <Plus className="h-4 w-4" />
                    Add Address
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setShowAddAddress(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
