"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorPhantomExhibitView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine"),
    UiCameraAnimationManager_1 = require("../../../../../UiCameraAnimation/UiCameraAnimationManager"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    SpringManorDefine_1 = require("../../SpringManorDefine"),
    SpringManorPhantomExhibitGrid_1 = require("./SpringManorPhantomExhibitGrid"),
    phantomExhibitBodySizeRecord = {
        Small: 1,
        Medium: 2,
        Huge: 3
    };
class SpringManorPhantomExhibitView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.emg = void 0, this.tmg = [], this.img = void 0, this.rmg = void 0, this.oTg =
            void 0, this.omg = void 0, this.dvg = 1, this.E0 = void 0, this.smg = 0, this.t4g = void 0, this
            .amg = () => {
                var i = new SpringManorPhantomExhibitGrid_1.SpringManorPhantomExhibitGrid;
                return i.OnToggleClick = this.hmg, i
            }, this.FNt = (i, t, e) => {
                this.lmg(i ?? [])
            }, this.hmg = (i, t) => {
                this.rmg = i, this.nTg(i), this._mg(), this.emg?.SelectGridProxy(t, !1)
            }, this.Jvt = () => {
                var i;
                (this.oTg ?? 0) === (this.omg ?? 0) ? (this.sTg(), this.CloseMe()) : ((i =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(434))
                    .FunctionMap.set(1, () => {
                        this.oTg = this.omg, void 0 !== this.E0 && this.fmg(this.E0, this.omg ?? 0), this
                            .sTg(), this.CloseMe()
                    }), i.FunctionMap.set(2, () => {
                        this.omg = this.oTg, ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("PhantomDisplayUpdated_Tips"), this.sTg(), this.CloseMe()
                    }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.dmg = () => {
                void 0 !== this.rmg && this.omg !== this.rmg && (void 0 !== this.omg && this.mmg(this.omg, !1),
                    this.omg = this.rmg, this.mmg(this.rmg, !0), this.nTg(this.omg), this._mg(),
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomDisplayUpdated_Tips"))
            }, this.gmg = () => {
                void 0 !== this.rmg && this.omg === this.rmg && (this.omg = void 0, this.oTg = void 0, this.mmg(
                        this.rmg, !1), this.Cmg(this.E0)
                    ?.HideSkeletalMeshComponent(), this._mg())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this.gmg]
        ]
    }
    async OnBeforeStartAsync() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor();
        var i, t = this.OpenParam,
            t = (this.E0 = t.TargetPhantomExhibitEntity, await this.pmg(), this.GetItem(7)),
            t = (t && (this.t4g = new ButtonItem_1.ButtonItem(t), this.t4g.SetFunction(this.dmg)), this.Cmg(this
                .E0));
        t && (i = this.vmg(), this.smg = t.GetItemId(), this.omg = this.smg, this.oTg = this.omg, this.dvg = i ?
            phantomExhibitBodySizeRecord[i] : 1, this.ymg(), this.Smg())
    }
    OnBeforeShow() {
        this.Mmg()
    }
    OnBeforeDestroy() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this.img?.ClearData(44)
    }
    ymg() {
        var i = this.GetLoopScrollViewComponent(2),
            t = this.GetItem(3)
            ?.GetOwner();
        i && t && (this.emg = new LoopScrollView_1.LoopScrollView(i, t, this.amg))
    }
    Smg() {
        var i = this.GetItem(4);
        i && (this.img = new FilterSortEntrance_1.FilterSortEntrance(i, this.FNt))
    }
    Mmg() {
        var i, t = [];
        for (const e of ConfigManager_1.ConfigManager.SpringManorConfig.GetPhantomExtraConfigByBodySize(this
                .dvg)) ModelManager_1.ModelManager.CalabashModel.CheckCalabashMonsterUnlocked(e.Id) && (i =
                ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigByMonsterId(e.Id)) && t
            .push(i.Id);
        this.img ? this.img.UpdateData(52, t) : this.lmg(t)
    }
    lmg(i) {
        var t = 0 < i.length;
        this.GetItem(1)
            ?.SetUIActive(!t);
        let e = void 0;
        var r = [];
        for (const h of i) {
            var o, s = ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(h);
            s && (s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(s
                .MonsterId)) && 0 !== s.length && (s = s[0], o = this.omg === s.ItemId, s = {
                    PhantomId: s.ItemId,
                    IsSelected: o
                }, o ? e = s : r.push(s))
        }
        e ? this.tmg = [e, ...r] : this.tmg = r, this.emg.RefreshByData(this.tmg, void 0, void 0, !0), t && 0 <
            this.tmg.length ? (this.emg.ScrollToGridIndex(0, !1), this.emg.SelectGridProxy(0, !1), this.rmg =
                this.tmg[0]?.PhantomId, this.nTg(this.rmg)) : (this.emg.DeselectCurrentGridProxy(), this.rmg =
                void 0), this._mg()
    }
    _mg() {
        var i = void 0 !== this.rmg,
            t = i && void 0 !== this.omg && this.omg === this.rmg,
            i = (this.t4g?.SetUiActive(i && !t), this.GetButton(8)
                ?.RootUIComp.SetUIActive(i && t), !t && this.omg);
        this.t4g && (i ? this.t4g.SetShowText("Text_PhantomExhibitionReplace_Text") : this.t4g.SetShowText(
            "Text_PhantomExhibitionEquip_Text"))
    }
    mmg(t, e) {
        for (let i = 0; i < this.tmg.length; ++i) {
            var r = this.tmg[i];
            if (r?.PhantomId === t) {
                r.IsSelected = e, this.emg?.RefreshGridProxy(i);
                break
            }
        }
    }
    nTg(i) {
        void 0 !== this.E0 && (this.oTg = i, this.fmg(this.E0, i))
    }
    async pmg() {
        var i, t = this.GetItem(0);
        t && (await (i = new PopupCaptionItem_1.PopupCaptionItem)
            .CreateThenShowByActorAsync(t.GetOwner()), i.SetCloseCallBack(this.Jvt), i.SetHelpCallBack(
        () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1
                    .PHANTOM_EXHIBIT_HELP_ID)
            }))
    }
    fmg(i, t) {
        var e = this.Cmg(i);
        return !!e && (0 === t ? this.Cmg(i)
            ?.HideSkeletalMeshComponent() : e.RefreshSkeletalMeshComponent(t), !0)
    }
    cmg(i) {
        var t, i = i ?? this.omg;
        return void 0 !== this.E0 && void 0 !== i && (t = ModelManager_1.ModelManager.CreatureModel
            .GetEntityById(this.E0)) ? (i = i, [{
            F4n: MathUtils_1.MathUtils.NumberToLong(t.CreatureDataId),
            L8n: i
        }]) : []
    }
    vmg() {
        return (this.Cmg(this.E0)
                ?.GetExhibitConfig())
            ?.PhantomSize
    }
    Cmg(i) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i);
        if (t) {
            t = t.Entity.GetComponent(357);
            if (t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                `刷新场景物品展示模型失败，PbDataId: ${i}，Entity没有ActorComponent`)
        }
    }
    sTg() {
        var i = this.omg ?? 0;
        i !== this.smg && (i = this.cmg(i), ActivityControllerHolder_1.ActivityControllerHolder
            .SpringManorController.RequestExhibitionSave(i))
    }
}
exports.SpringManorPhantomExhibitView = SpringManorPhantomExhibitView;
//# sourceMappingURL=SpringManorPhantomExhibitView.js.map
