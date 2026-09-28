"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalFieldRenderMaskAbility = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../../../GlobalData");
LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines");
RenderDataManager_1 = require("../../../../Render/Data/RenderDataManager");
SceneItemElementalFieldActorController_1 = require("../SceneItemElementalFieldActorController");
PLAYER_FIELD_RADIUS_KEY = "PlayerFieldRadius";
PLAYER_FIELD_LOCATION_KEY = "PlayerFieldLocation";
PLAYER_FIRE_OPENED_KEY = "PlayerFieldOpened";
PLAYER_WATER_OPENED_KEY = "PlayerFieldOpened_Water";
PLAYER_WOOD_OPENED_KEY = "PlayerFieldOpened_Wood";
allOpenedKeys = [PLAYER_FIRE_OPENED_KEY, PLAYER_WATER_OPENED_KEY, PLAYER_WOOD_OPENED_KEY];
elementOpenedKeyMap = new Map([["关卡.Common.匣子元素.火", PLAYER_FIRE_OPENED_KEY], ["关卡.Common.匣子元素.水", PLAYER_WATER_OPENED_KEY], ["关卡.Common.匣子元素.木", PLAYER_WOOD_OPENED_KEY]]);
class PlayerElementalFieldRenderMaskAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.xmS = void 0
    }
    OnAddAbility(e)
    {
        return void 0 !== e.GetComponent(381)
    }
    ShouldActivate(e)
    {
        return e.GetComponent(381).FieldOpened
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(381).FieldOpened
    }
    OnActivated(e)
    {}
    OnDeactivated(e)
    {
        SceneItemElementalFieldActorController_1.SceneItemElementalFieldActorController.ClearPlayerFieldSphere();
        var a = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        a?.IsValid() && this.BmS(a, void 0);
        this.xmS = void 0
    }
    OnTick(e, a)
    {
        var t;
        l = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        l?.IsValid() && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.IsInit && (t = t.Entity.GetComponent(3)) && (t = t.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, l, FNameUtil_1.FNameUtil.GetDynamicFName(PLAYER_FIELD_LOCATION_KEY), UE.KismetMathLibrary.Conv_VectorDoubleToLinearColor(t)), "关卡.Common.匣子元素.火" === (e = e.GetComponent(381)).FieldElementType ? SceneItemElementalFieldActorController_1.SceneItemElementalFieldActorController.UpdatePlayerFieldSphere(t.X, t.Y, t.Z, e.Config.FieldRadius) : SceneItemElementalFieldActorController_1.SceneItemElementalFieldActorController.ClearPlayerFieldSphere(); this.xmS !== e.FieldElementType) && (void 0 === this.xmS && UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, l, FNameUtil_1.FNameUtil.GetDynamicFName(PLAYER_FIELD_RADIUS_KEY), e.Config.FieldRadius); this.BmS(l, e.FieldElementType); this.xmS = e.FieldElementType)
    }
    BmS(e, a)
    {
        var t = void 0 !== a ? elementOpenedKeyMap.get(a) : void 0;
        for (const l of allOpenedKeys) UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, e, FNameUtil_1.FNameUtil.GetDynamicFName(l); l === t ? 1 : 0)
    }
}
exports.PlayerElementalFieldRenderMaskAbility = PlayerElementalFieldRenderMaskAbility;
//# sourceMappingURL=PlayerElementalFieldRenderMaskAbility.js.map
