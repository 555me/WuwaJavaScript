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
PLAYER_FIELD_RADIUS_KEY = "PlayerFieldRadius";
PLAYER_FIELD_LOCATION_KEY = "PlayerFieldLocation";
PLAYER_FIRE_OPENED_KEY = "PlayerFieldOpened";
PLAYER_WATER_OPENED_KEY = "PlayerFieldOpened_Water";
PLAYER_WOOD_OPENED_KEY = "PlayerFieldOpened_Wood";
FLOWER_BRIDGE_RADIUS_KEY = "FlowerBridge_Radius";
elementOpenedKeyMap = new Map([["关卡.Common.匣子元素.火", PLAYER_FIRE_OPENED_KEY], ["关卡.Common.匣子元素.水", PLAYER_WATER_OPENED_KEY], ["关卡.Common.匣子元素.木", PLAYER_WOOD_OPENED_KEY]]);
elementRadiusKeyMap = new Map([["关卡.Common.匣子元素.火", FLOWER_BRIDGE_RADIUS_KEY]]);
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
    {
        var a = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        a?.IsValid() && (e = e.GetComponent(381); this.vRM(a, e.FieldElementType, e.Config.FieldRadius))
    }
    OnDeactivated(e)
    {
        var a = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        a?.IsValid() && this.vRM(a, void 0, 0);
        this.xmS = void 0
    }
    OnTick(e, a)
    {
        var t;
        r = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        r?.IsValid() && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.IsInit && (t = t.Entity.GetComponent(3)) && (t = t.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, r, FNameUtil_1.FNameUtil.GetDynamicFName(PLAYER_FIELD_LOCATION_KEY), UE.KismetMathLibrary.Conv_VectorDoubleToLinearColor(t)); t = e.GetComponent(381); this.xmS !== t.FieldElementType) && (void 0 === this.xmS && UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, r, FNameUtil_1.FNameUtil.GetDynamicFName(PLAYER_FIELD_RADIUS_KEY), t.Config.FieldRadius); this.vRM(r, t.FieldElementType, t.Config.FieldRadius); this.xmS = t.FieldElementType)
    }
    vRM(e, a, t)
    {
        for (var [r, i] of elementOpenedKeyMap)
        {
            var l = r === a;
            i = (UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, e, FNameUtil_1.FNameUtil.GetDynamicFName(i), l ? 1 : 0), elementRadiusKeyMap.get(r));
            void 0 !== i && UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, e, FNameUtil_1.FNameUtil.GetDynamicFName(i), l ? t : 0)
        }
    }
}
exports.PlayerElementalFieldRenderMaskAbility = PlayerElementalFieldRenderMaskAbility;
//# sourceMappingURL=PlayerElementalFieldRenderMaskAbility.js.map
