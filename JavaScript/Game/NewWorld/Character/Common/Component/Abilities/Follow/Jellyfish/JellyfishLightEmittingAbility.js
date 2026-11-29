"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishLightEmittingAbility = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
LevelEntityAbilityBase_1 = require("../../../../../../../LevelEntityAbility/LevelEntityAbilityBase");
class JellyfishLightEmittingAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    OnActivated(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Jellyfish", 10, "水母发光能力激活")
    }
    OnDeactivated(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Jellyfish", 10, "水母发光能力失活")
    }
}
exports.JellyfishLightEmittingAbility = JellyfishLightEmittingAbility;
//# sourceMappingURL=JellyfishLightEmittingAbility.js.map
