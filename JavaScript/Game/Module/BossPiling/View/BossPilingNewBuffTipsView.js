"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingNewBuffTipsView = void 0;
const UE = require("ue"),
    BuffById_1 = require("../../../../Core/Define/ConfigQuery/BuffById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BossPilingBuffSimpleItem_1 = require("./Item/BossPilingBuffSimpleItem");
class BossPilingNewBuffTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.rgi = !1, this.bXC = void 0, this.BuffItem = void 0, this
            .PlayRate = 1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UINiagara],
            [6, UE.UIItem],
            [7, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.bXC = new BossPilingBuffCountPanel, await this.bXC.CreateThenShowByResourceIdAsync(
                "UiItem_BossPilingGameLevel", this.GetRootItem()), this.BuffItem =
            new BossPilingBuffSimpleItem_1.BossPilingBuffSimpleItem, await this.BuffItem
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())
    }
    OnStart() {
        var e = this.OpenParam,
            [i, s] = ConfigManager_1.ConfigManager.BossPilingConfig.GetTipsPlayRate(),
            s = (this.PlayRate = 1 < ModelManager_1.ModelManager.BossPilingModel.InstBuffAcquireCount ? s : i,
                ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(e.BuffId));
        this.bXC?.Refresh(e.OldValue, e.NewValue, Number(s.BuffId));
        const t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityConfig(s.Quality);
        this.rgi = 5 <= (t?.Id ?? 0);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.rgi ? "NS_Fx_LGUI_Item_Golden" :
            "NS_Fx_LGUI_Item_Other");
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem, e => {
                var i;
                e && UiManager_1.UiManager.IsViewOpen("BossPilingNewBuffTipsView") && this.RootItem && ((i =
                        this.GetUiNiagara(5))
                    .SetNiagaraSystem(e), this.rgi || (e = UE.Color.FromHex(t.TextColor), i
                        .ColorParameter.Get("Color")
                        .Constant = UE.LinearColor.FromSRGBColor(e)))
            }, 100, this.MemoryTag), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Name), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(3), s.Desc, ...s.DescArgs), this.BuffItem.Refresh(e.BuffId, !
                1, 0), this.k3i(t.TextureAcquireBg, t.TextureAcquireFlow), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(e => {
                "Golden" !== e && "Start01" !== e || this.CloseMe()
            }), this.GetItem(6)
            ?.SetUIActive(0 === e.OldValue), this.GetTexture(0)
            ?.SetUIActive(!1)
    }
    k3i(e, i) {
        this.SetTextureByPath(e, this.GetTexture(4)), this.SetTextureByPath(i, this.GetTexture(7))
    }
    OnAfterShow() {
        this.SPe?.PlayLevelSequenceByName(this.rgi ? "Golden" : "Start01", !1, this.PlayRate), this.bXC
            ?.PlaySequence(this.PlayRate)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.BossPilingModel.InstBuffAcquireCount--, ModelManager_1.ModelManager
            .ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
}
exports.BossPilingNewBuffTipsView = BossPilingNewBuffTipsView;
class BossPilingBuffCountPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e, i, s) {
        s = BuffById_1.configBuffById.GetConfig(s);
        this.GetText(3)
            ?.SetUIActive(i < s.StackLimitCount), this.GetItem(2)
            ?.SetUIActive(i < s.StackLimitCount), i >= s.StackLimitCount ? this.GetText(1)
            ?.SetText(i + " (MAX)") : (this.GetText(1)
                ?.SetText("" + e), this.GetText(3)
                ?.SetText("" + i))
    }
    PlaySequence(e) {
        this.SPe?.PlayLevelSequenceByName("Start", !1, e)
    }
}
//# sourceMappingURL=BossPilingNewBuffTipsView.js.map
