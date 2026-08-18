"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueCameraEffect = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
CharacterUtils_1 = require("../../../../CharacterUtils");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueCameraEffect extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.hJ = 0
    }
    OnCreate()
    {
        this.CueConfig.Path && this.EntityHandle.Entity.GetComponent(3).IsAutonomousProxy && CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(this.EntityHandle) && (0 !== this.hJ && ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.hJ); this.hJ = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(this.CueConfig.Path))
    }
    OnDestroy()
    {
        0 !== this.hJ && (ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.hJ); this.hJ = 0)
    }
    OnEnable()
    {
        this.OnCreate()
    }
    OnDisable()
    {
        this.OnDestroy()
    }
}
exports.GameplayCueCameraEffect = GameplayCueCameraEffect;
//# sourceMappingURL=GameplayCueCameraEffect.js.map
