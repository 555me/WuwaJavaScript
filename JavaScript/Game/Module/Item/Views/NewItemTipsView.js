"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewItemTipsView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    SmallItemGrid_1 = require("../../Common/SmallItemGrid/SmallItemGrid"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class NewItemTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.GridItem = void 0, this.SPe = void 0, this.rgi = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UINiagara],
            [7, UE.UITexture]
        ]
    }
    async K3e() {
        this.GridItem = new SmallItemGrid_1.SmallItemGrid, await this.GridItem.CreateThenShowByActorAsync(this
            .GetItem(2)
            .GetOwner())
    }
    ytp(e) {
        e = {
            Data: e,
            Type: 4,
            ItemConfigId: e,
            IconPath: ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e)
                .Icon
        };
        this.GridItem.Apply(e)
    }
    async Stp() {
        var e = this.OpenParam;
        if (void 0 === e) Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品id!"), this
            .CloseMe();
        else {
            var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
            if (void 0 === i) Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品配置!", [
                "itemId", e
            ]), this.CloseMe();
            else {
                e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByConfig(i);
                const t = UE.Color.FromHex(e.TextColor);
                this.rgi = 5 <= (e?.Id ?? 0);
                i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.rgi ?
                    "NS_Fx_LGUI_Item_Golden" : "NS_Fx_LGUI_Item_Other");
                const r = new CustomPromise_1.CustomPromise;
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem, e => {
                    var i = this.GetUiNiagara(5);
                    i.SetNiagaraSystem(e), this.rgi || (i.ColorParameter.Get("Color")
                        .Constant = UE.LinearColor.FromSRGBColor(t)), r.SetResult(void 0)
                }, 100, this.MemoryTag), await r.Promise
            }
        }
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.Stp(), this.K3e()])
    }
    OnStart() {
        var e, i, t = this.OpenParam;
        void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品id!"), this
            .CloseMe()) : void 0 === (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t)) ?
            (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品配置!", ["itemId", t]), this
                .CloseMe()) : (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByConfig(e),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(3), e.ObtainedShowDescription), this.k3i(i.TextureAcquireBg, i
                    .TextureAcquireFlow), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                    .RootItem), this.SPe.BindSequenceCloseEvent(e => {
                    "Golden" !== e && "Start01" !== e || this.CloseMe()
                }), (i = ConfigManager_1.ConfigManager.ItemConfig.GetMainTypeConfig(e.MainTypeId))
                ?.IconFirstAchieve && this.SetTextureByPath(i.IconFirstAchieve, this.GetTexture(0)), this.ytp(t)
                )
    }
    k3i(e, i) {
        this.SetTextureByPath(e, this.GetTexture(4)), this.SetTextureByPath(i, this.GetTexture(7))
    }
    OnAfterShow() {
        this.SPe?.PlayLevelSequenceByName(this.rgi ? "Golden" : "Start01")
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
}
exports.NewItemTipsView = NewItemTipsView;
//# sourceMappingURL=NewItemTipsView.js.map
