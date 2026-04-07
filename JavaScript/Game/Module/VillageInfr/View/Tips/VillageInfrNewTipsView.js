"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrNewTipsView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VillageInfrNewTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.rgi = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UINiagara]
        ]
    }
    OnStart() {
        var e = this.OpenParam,
            e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(e),
            i = e.Requirement.keys().next().value;
        if (void 0 === i) Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品id!"), this.CloseMe();
        else {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i);
            if (void 0 === t) Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品配置!", ["itemId", i]), this.CloseMe();
            else {
                var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByConfig(t);
                const a = UE.Color.FromHex(r.TextColor);
                this.GetText(1).SetColor(a), this.rgi = 5 <= (r?.Id ?? 0);
                var s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.rgi ? "NS_Fx_LGUI_Item_Golden" : "NS_Fx_LGUI_Item_Other"),
                    s = (ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.NiagaraSystem, e => {
                        var i;
                        e && UiManager_1.UiManager.IsViewOpen("NewItemTipsView") && this.RootItem && ((i = this.GetUiNiagara(5)).SetNiagaraSystem(e), this.rgi || (i.ColorParameter.Get("Color").Constant = UE.LinearColor.FromSRGBColor(a)))
                    }, 100, this.MemoryTag), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "VillageInfr_Tips_Itemsatisfies", new LguiUtil_1.TableTextArgNew(t.Name)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "VillageInfr_Tips_Deliverytips", new LguiUtil_1.TableTextArgNew(e.Name)), this.SetItemIcon(this.GetTexture(2), i), this.SetTextureByPath(r.AcquireNewItemQualityTexPath, this.GetTexture(4)), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(e => {
                        "Golden" !== e && "Start01" !== e || this.CloseMe()
                    }), ConfigManager_1.ConfigManager.ItemConfig.GetMainTypeConfig(t.MainTypeId));
                s?.IconFirstAchieve && this.SetTextureByPath(s.IconFirstAchieve, this.GetTexture(0))
            }
        }
    }
    OnAfterShow() {
        this.SPe?.PlayLevelSequenceByName(this.rgi ? "Golden" : "Start01")
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
}
exports.VillageInfrNewTipsView = VillageInfrNewTipsView;
//# sourceMappingURL=VillageInfrNewTipsView.js.map