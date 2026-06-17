"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomTipsView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    VisionGridItem_1 = require("../../Calabash/VisionGridItem"),
    MediumItemGridLevelAndLockComponent_1 = require(
        "../../Common/MediumItemGrid/MediumItemGridComponent/MediumItemGridLevelAndLockComponent"),
    VisionFetterSuitItem_1 = require("../../Phantom/Vision/View/VisionFetterSuitItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhantomTipsAttributeItem_1 = require("../SpecialItem/PhantomTipsAttributeItem");
class PhantomTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.rgi = !1, this.poh = void 0, this.voh = void 0, this.bxt = void 0, this.WGu =
            void 0, this.Iep = void 0, this.Moh = () => {
                this.IsPendingDestroy || this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UINiagara],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture]
        ]
    }
    async Tep() {
        this.Iep = new VisionGridItem_1.VisionGridItem, await this.Iep.CreateThenShowByActorAsync(this.GetItem(
                2)
            .GetOwner())
    }
    async Rep() {
        this.poh = new PhantomTipsAttributeItem_1.PhantomTipsAttributeItem, await this.poh
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())
    }
    async Lep() {
        this.voh = new PhantomTipsAttributeItem_1.PhantomTipsAttributeItem, await this.voh
            .CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())
    }
    async fpt() {
        var i = this.GetItem(4);
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(i), await this.bxt
            .CreateThenShowByActorAsync(i.GetOwner())
    }
    async _ql() {
        this.WGu = new MediumItemGridLevelAndLockComponent_1.MediumItemGridLevelAndLockComponent, await this.WGu
            .CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner()), this.WGu.SetLevel(void 0)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.Tep(), this.fpt(), this.Rep(), this.Lep(), this._ql()]), this.GetButton(8)
            .SetSelfInteractive(!1)
    }
    OnStart() {
        var i, t = this.OpenParam;
        void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 58, "PhantomTipsView无效输入"), this
            .CloseMe()) : void 0 === (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(
            t)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 58, "PhantomTipsView无效uniqueId", [
            "uniqueId", t
        ]), this.CloseMe()) : (this.Hqe(i), this._Oe(i), t = this.rgi ? "Golden" : "Start01", this
            .UiViewSequence.StartSequenceName = t, this.UiViewSequence.AddSequenceFinishEvent(t, this.Moh))
    }
    Hqe(i) {
        var t = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(i.GetQuality()),
            e = this.GetText(0),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(e, i.GetMonsterName()), this.GetText(1)
                .SetText(i.GetCost()
                    .toString()), this.Iep.RefreshByData(i.GetConfigId(!0)), this.SetTextureByPath(t
                    .TextureAcquireBg, this.GetTexture(3)), this.SetTextureByPath(t.TextureAcquireFlow, this
                    .GetTexture(11)), this.rgi = 5 === t?.Id, ConfigManager_1.ConfigManager.PhantomBattleConfig
                .GetFetterGroupById(i.GetFetterGroupId()));
        this.bxt.Update(e), this.fvt(i), this.Soh(t)
    }
    _Oe(i) {
        var t = i.GetIsLock(),
            i = i.GetIsDeprecated();
        this.WGu.SetLock(t), this.WGu.SetDeprecate(i), this.GetButton(8)
            .SetSelfInteractive(!0)
    }
    fvt(i) {
        i = i.GetMainPropShowAttributeList(1);
        i.length < 2 || (this.poh.RefreshUi(i[0]), this.voh.RefreshUi(i[1]))
    }
    Soh(i) {
        const e = UE.Color.FromHex(i.TextColor);
        this.rgi = 5 === i?.Id;
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.rgi ? "NS_Fx_LGUI_Item_Golden" :
            "NS_Fx_LGUI_Item_Other");
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem, i => {
            var t;
            i && UiManager_1.UiManager.IsViewOpen("PhantomTipsView") && this.RootItem && ((t = this
                    .GetUiNiagara(7))
                .SetNiagaraSystem(i), this.rgi || (t.ColorParameter.Get("Color")
                    .Constant = UE.LinearColor.FromSRGBColor(e)))
        }, 100, this.MemoryTag)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
}
exports.PhantomTipsView = PhantomTipsView;
//# sourceMappingURL=PhantomTipsView.js.map
