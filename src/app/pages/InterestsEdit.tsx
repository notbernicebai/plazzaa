import { useState } from "react";

import { SelectOptions } from "../../components/Filter";
import { prop } from "../../lib/record-helpers";
import { useThemes } from "../../stores/data";
import { FormHero } from "../../components/Form";
import { StatusLoading } from "../../components/StatusLoading";
import { StatusError } from "../../components/StatusError";
import { useContextUser, useProfile } from "../../stores/user";

export function InterestsEdit() {
  const profile = useProfile();
  const { dispatch } = useContextUser();
  const themes = useThemes().map(prop("name"));
  const initial =
    profile.status === "success"
      ? profile.value.locationsOfInterests.map(prop("name"))
      : [];
  const [interests, setInterests] = useState<readonly string[]>(initial);

  return (
    <section className="flex flex-col min-h-screen">
      <FormHero
        title="choose your interests"
        subtitle="Tell us what you are interested in"
      />

      {profile.status === "pending" && <StatusLoading />}

      {profile.status === "failure" && <StatusError />}

      {profile.status === "success" && (
        <div className="p-6">
          <div className="h-4" />
          <SelectOptions
            title="tags"
            options={themes}
            selected={interests}
            setSelected={setInterests}
          />
        </div>
      )}
      <div className="h-28" />
      <div className="text-sm fixed bottom-0 left-0 w-full bg-white z-50 flex justify-end gap-4 px-6 py-4 border border-t-gray-200">
        {interests.length < 3 ? (
          <div className="capitalize font-semibold py-2  text-red-500 text-sm">
            select 3 or more interests
          </div>
        ) : (
          <button
            type="button"
            className="uppercase font-semibold border-2 border-plazzaa-primary rounded-md bg-plazzaa-primary py-2 px-4 text-white text-xs"
            onClick={() => {
              if (interests.length < 3) return;
              dispatch({ type: "save-interests", interests });
            }}
          >
            save
          </button>
        )}
      </div>
    </section>
  );
}
