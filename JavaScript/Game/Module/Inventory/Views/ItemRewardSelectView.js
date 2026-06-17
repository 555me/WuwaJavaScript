"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDescribeComponent = exports.ItemRewardSelectView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    GiftType_1 = require("../../../../Core/Define/Config/SubType/GiftType"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefine_1 = require("../../Item/ItemDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    SimpleGenericLayout_1 = require("../../Util/Layout/SimpleGenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ItemRewardSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.fGt = void 0, this.eGp = void 0, this.tGp = 0, this.iGp = new Map, this.rGp =
            new Map, this.yq0 = void 0, this.SLo = void 0, this.jdu = () => {
                UiManager_1.UiManager.CloseView("ItemRewardSelectView", () => {
                    var e = this.fGt.AccumulateSourceId;
                    0 < e && UiManager_1.UiManager.OpenView("GachaAccumulateBonusView", e)
                })
            }, this.oGp = (e, t) => {
                var i, s = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(t);
                void 0 === s || 0 === s.length ? Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 27,
                        "找不到角色配置", ["itemId", t]) : this.nGp(t) ? ModelManager_1.ModelManager.RoleModel
                    .GetRoleLeftResonantCountWithInventoryItem(s[0]) <= 0 ? (s = new ItemDefine_1
                        .ItemConvertTipsParam, i = ModelManager_1.ModelManager.RoleModel
                        .GetResonantItemConvertItemResult(t)[0], s.BeforeItemData = [{
                            IncId: 0,
                            ItemId: t
                        }, 1], s.AfterItemData = i, s.OnConfirmCallBack = () => {
                            this.sGp(e, t)
                        }, i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i[0].ItemId), i =
                        MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name), s.ShowText = StringUtils_1
                        .StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                            "WavebandChooseTest_1"), i), UiManager_1.UiManager.OpenView("ItemConvertTipsView",
                            s)) : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(494))
                        .FunctionMap.set(2, () => {
                            this.sGp(e, t)
                        }), (s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t)) && (s =
                            MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name), i.SetTextArgs(s)),
                        UiManager_1.UiManager.OpenView("ConfirmBoxView", i)) : this.sGp(e, t)
            }, this.sGp = (e, t) => {
                this.fGt.OnSelectItemCallBack && this.fGt.OnSelectItemCallBack(e, t), this.CloseMe()
            }, this.Wvt = (e, t) => {
                this.aGp(e), this.tGp = e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.yq0 = await ControllerHolder_1.ControllerHolder.GachaAccumulateController
            .GetResonantChainOptionLimitInfoAsync(), this.fGt = this.OpenParam;
        var e = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetSelectRolePerformanceConfig(this.fGt
                .GiftPackageId)
            .PrefabPath,
            t = new ItemRewardSelectContent,
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        await t.CreateThenShowByPathAsync(e, this.GetItem(1)), this.eGp = t, this.eGp
            .SetOnClickBackButtonCallBack(this.jdu), this.eGp.SetOnSelectItemCallBack(this.Wvt), this.eGp
            .SetOnConfirmButtonCallBack(this.oGp), this.eGp.SetLimitInfo(this.yq0 ?? void 0), await this.$e0()
    }
    async $e0() {
        var e = ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(this.fGt.GiftPackageId);
        if (e?.Type !== GiftType_1.GiftType.ResonantChainOptional) Log_1.Log.CheckError() && Log_1.Log.Error(
            "Inventory", 27, "找不到礼包配置", ["GiftPackageId", this.fGt.GiftPackageId]);
        else {
            var t = new Array;
            for (const a of e.Content) {
                var i = a[0],
                    s = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetSelectRoleItemPerformance(i)
                    .BgPrefabPath;
                t.push(this.We0(i, s))
            }
            await Promise.all(t)
        }
    }
    async We0(e, t) {
        t = (await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, this.GetItem(0)))
            .GetComponentByClass(UE.UIItem.StaticClass()), t.SetUIActive(!1), this.iGp.set(e, t), t =
            new UiSequencePlayer_1.UiSequencePlayer(t);
        this.rGp.set(e, t)
    }
    nGp(e) {
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        return !!e && !!e.ShowTypes.includes(30)
    }
    OnBeforeShow() {
        this.eGp.Refresh(this.fGt.GiftPackageId)
    }
    async aGp(e) {
        var t = this.GetItem(0),
            i = this.iGp.get(e),
            i = (i ? this.SLo = i : (i = ConfigManager_1.ConfigManager.GachaAccumulateConfig
                    .GetSelectRoleItemPerformance(e)
                    .BgPrefabPath, i = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(i, t), this.SLo = i
                    .GetComponentByClass(UE.UIItem.StaticClass()), this.iGp.set(e, this.SLo), t =
                    new UiSequencePlayer_1.UiSequencePlayer(this.SLo), this.rGp.set(e, t)), this.SLo
                .SetUIActive(!0), this.SLo.SetHierarchyIndex(1), this.tGp && (i = this.rGp.get(this.tGp)) && (
                    t = new CustomPromise_1.CustomPromise, await i.PlaySequenceAsync("SwitchOut", t, !0)), this
                .rGp.get(e));
        i && i.PlaySequencePurely("SwitchIn", !0)
    }
    async OnPlayingStartSequenceAsync() {
        var e = this.rGp.get(this.tGp);
        e && (e?.StopPrevSequence(!1, !0), e.PlaySequencePurely("Start")), await this.eGp
            .PlayStartSequenceAsync()
    }
    async OnPlayingCloseSequenceAsync() {
        var e = this.rGp.get(this.tGp);
        e && e.PlaySequencePurely("Close"), await this.eGp.PlayCloseSequenceAsync()
    }
}
exports.ItemRewardSelectView = ItemRewardSelectView;
class ItemRewardSelectContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rcr = void 0, this.j2e = void 0, this.xqp = () => {}, this.hGp = () => {},
            this.lGp = () => {}, this.lqe = void 0, this.p4e = void 0, this.eGe = void 0, this.b9i = 0, this
            .G7f = 0, this._Gp = new Array, this.yq0 = void 0, this.sOt = () => {
                this.lGp(this.b9i, this._Gp[this.b9i])
            }, this.d2t = () => new ItemSelectRewardItem, this.kqe = e => {
                this.b9i = e, this.Refresh(this.G7f)
            }
    }
    SetOnClickBackButtonCallBack(e) {
        this.xqp = e
    }
    SetOnSelectItemCallBack(e) {
        this.hGp = e
    }
    SetOnConfirmButtonCallBack(e) {
        this.lGp = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.SpineSkeletonAnimationComponent],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.j2e = new RoleDescribeComponent, await this.j2e.CreateThenShowByActorAsync(this.GetItem(8)
            .GetOwner())
    }
    OnStart() {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.p4e = new ButtonItem_1.ButtonItem(this.GetItem(6)), this
            .eGe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.d2t), this.lqe
            .SetCloseCallBack(() => {
                this.xqp()
            }), this.lqe.SetHelpCallBack(() => {
                var e = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetSelectRolePerformanceConfig(
                    this.G7f);
                e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.HelpId)
            }), this.p4e.SetFunction(this.sOt)
    }
    uGp(e) {
        var e = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e);
        return void 0 !== e && (e = e[0], void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(
            e))
    }
    Sq0(e) {
        var t = this.yq0;
        if (void 0 !== t)
            for (const i of t.ItemInfos)
                if (i.ItemId === e) return i.Count < t.LimitNum;
        return !0
    }
    cGp() {
        var t = this._Gp[this.b9i],
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        if (i && i.ShowTypes.includes(30))
            if (this.uGp(t) && this.Sq0(t)) {
                i = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(t);
                if (void 0 !== i && 0 !== i.length) {
                    let e = ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(i[
                        0]) <= 0 ? "CurrentResonantCountMax" : "CurrentResonantCount";
                    this.GetItem(3)
                        .SetUIActive(!0);
                    t = (ConfigManager_1.ConfigManager.RoleResonanceConfig?.GetResonanceMaxLevel() ?? 0) -
                        ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(i[0]);
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e, t)
                }
            } else this.GetItem(3)
                .SetUIActive(!1)
    }
    dGp() {
        var e = this._Gp[this.b9i];
        this.uGp(e) && this.Sq0(e) ? (this.GetItem(5)
            .SetUIActive(!1), this.p4e?.SetActive(!0)) : (this.GetItem(5)
            .SetUIActive(!0), this.p4e?.SetActive(!1))
    }
    SetLimitInfo(e) {
        this.yq0 = e ?? void 0
    }
    Refresh(e) {
        var t = ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(e);
        if (t?.Type !== GiftType_1.GiftType.ResonantChainOptional) Log_1.Log.CheckError() && Log_1.Log.Error(
            "Inventory", 27, "找不到礼包配置", ["GiftPackageId", e]);
        else {
            this._Gp.length = 0;
            for (const r of t.Content) this._Gp.push(r[0]);
            this.G7f = e;
            var i = this._Gp,
                s = new Array;
            for (let e = 0; e < i.length; e++) {
                var a = new ItemSelectRewardItemData;
                a.Index = e, a.ItemId = i[e], a.SelectState = e === this.b9i, a.LimitInfo = this.yq0, a
                    .OnClickToggleCallBack = this.kqe, s.push(a)
            }
            this.eGe.RefreshByDataAsync(s), this.cGp(), this.dGp();
            t = i[this.b9i];
            this.hGp(t, this.b9i), this.P3l(), this.mGp(), this.gGp()
        }
    }
    async P3l() {
        var e = this._Gp[this.b9i],
            t = this.GetSpine(7),
            e = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetSelectRoleItemPerformance(e),
            i = e.SpineAtlasPath,
            e = e.SpineDataPath;
        await this.SetSpineAssetByPath(i, e, t), this.GetSpine(7)
            .SetAnimation(0, "idle", !0)
    }
    mGp() {
        var e = this._Gp[this.b9i],
            e = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e);
        void 0 !== e && (e = e[0], this.j2e.Update(e))
    }
    gGp() {
        this.rcr.PlaySequencePurely("SwitchIn"), this.rcr.PlaySequencePurely("SwitchOut")
    }
    async PlayStartSequenceAsync() {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Start", e)
    }
    async PlayCloseSequenceAsync() {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Close", e)
    }
}
class ItemSelectRewardItemData {
    constructor() {
        this.Index = 0, this.ItemId = 0, this.SelectState = !1, this.LimitInfo = void 0, this
            .OnClickToggleCallBack = () => {}
    }
}
class ItemSelectRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.kqe = () => {
            this.Data.OnClickToggleCallBack(this.Data.Index)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.Data = e, this.R3a(e), this.Aqe(e), this.Wbe(e), this.fGp(e), this.Mq0(e)
    }
    R3a(e) {
        e = e.SelectState ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(e, !1)
    }
    Aqe(e) {
        var t = this.GetTexture(1);
        this.SetItemIcon(t, e.ItemId)
    }
    Wbe(e) {
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId);
        this.GetText(2)
            .ShowTextNew(e.Name)
    }
    uGp(e) {
        var e = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e);
        return void 0 !== e && (e = e[0], void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(
            e))
    }
    IfCanResonant(e) {
        return !(ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(e) <= 0)
    }
    fGp(e) {
        var t = this.GetItem(3);
        this.uGp(e.ItemId) ? t.SetUIActive(!1) : t.SetUIActive(!0)
    }
    Mq0(e) {
        let t = 0;
        var i = e.LimitInfo?.LimitNum ?? 0;
        for (const r of e.LimitInfo?.ItemInfos ?? [])
            if (r.ItemId === e.ItemId) {
                t = r.Count;
                break
            } var s = i - t,
            a = 0 < s ? "ResonantChainOptionLimitInfoTextNormal" : "ResonantChainOptionLimitInfoTextMax";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), a, s, i)
    }
}
class RoleDescribeComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.SPe = void 0, this.$be = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [2, UE.UIHorizontalLayout],
            [5, UE.UISprite]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .PlayLevelSequenceByName("Start"), this.$be = new SimpleGenericLayout_1.SimpleGenericLayout(this
                .GetHorizontalLayout(2)), this.GetTexture(3)
            ?.SetUIActive(!0), this.GetSprite(5)
            ?.SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1)
    }
    Update(e) {
        this.dFe = e;
        var t, i, s, e = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(this.dFe);
        e && (this.GetText(0)
            .ShowTextNew(e.Name), t = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e
                .ElementId), i = this.GetTexture(3), s = this.GetSprite(4), this.SetTextureByPath(t.Icon,
            i), this.SetSpriteByPath(t.GachaElementBgSpritePath, s, !1), this.n4e(e.QualityId))
    }
    n4e(e) {
        this.$be.RebuildLayout(e)
    }
}
exports.RoleDescribeComponent = RoleDescribeComponent;
//# sourceMappingURL=ItemRewardSelectView.js.map
