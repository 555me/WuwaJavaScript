"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryNewTipsView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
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
class HonamiStoryNewTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Q$l = void 0, this.SPe = void 0, this.rgi = !1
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
    ytp(e) {
        e = {
            Data: e,
            Type: 4,
            ItemConfigId: e,
            IconPath: ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e)
                .Icon
        };
        this.Q$l.Apply(e)
    }
    async K3e() {
        this.Q$l = new SmallItemGrid_1.SmallItemGrid, await this.Q$l.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner())
    }
    async Stp() {
        var e = this.OpenParam.GetItemId();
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
                this.GetText(1)
                    .SetColor(t), this.rgi = 5 <= (e?.Id ?? 0);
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
        var e, i, t, r = this.OpenParam,
            o = r.GetItemId();
        void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品id!"), this
            .CloseMe()) : void 0 === (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(o)) ?
            (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品配置!", ["itemId", o]), this
                .CloseMe()) : (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByConfig(e),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), (t = ConfigManager_1.ConfigManager
                    .HonamiStoryConfig.GetHonamiStoryItem(o)) && 1 === t.ItemType ? (r = r.GetBuffTempIdList()[
                        0].BuffId, r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryBuffTemp(
                    r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.DescSimple, ...r.DescSimpleArgs)
                    ) : t && 2 === t.ItemType && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t
                    .AttributesDescription), this.k3i(i.TextureAcquireBg, i.TextureAcquireFlow), this.SPe =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(
                    e => {
                        "Golden" !== e && "Start01" !== e || this.CloseMe()
                    }), (r = ConfigManager_1.ConfigManager.ItemConfig.GetMainTypeConfig(e.MainTypeId))
                ?.IconFirstAchieve && this.SetTextureByPath(r.IconFirstAchieve, this.GetTexture(0)), this.ytp(o)
                )
    }
    k3i(e, i) {
        this.SetTextureByPath(e, this.GetTexture(4)), this.SetTextureByPath(i, this.GetTexture(7))
    }
    OnAfterShow() {
        this.SPe?.PlayLevelSequenceByName(this.rgi ? "Golden" : "Start01"), AudioSystem_1.AudioSystem.PostEvent(
            "play_ui_honamistory_pick_up_normal")
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
}
exports.HonamiStoryNewTipsView = HonamiStoryNewTipsView;
//# sourceMappingURL=HonamiStoryNewTipsView.js.map
