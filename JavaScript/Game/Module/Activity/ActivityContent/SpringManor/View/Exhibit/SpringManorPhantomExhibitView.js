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
        super(...arguments), this.mmg = void 0, this.fmg = [], this.gmg = void 0, this.Cmg = void 0, this.rTg = void 0, this.pmg = void 0, this.cvg = 1, this.E0 = void 0, this.ymg = 0, this.t3g = void 0, this.Smg = () => {
            var i = new SpringManorPhantomExhibitGrid_1.SpringManorPhantomExhibitGrid;
            return i.OnToggleClick = this.Mmg, i
        }, this.FNt = (i, t, e) => {
            this.Emg(i ?? [])
        }, this.Mmg = (i, t) => {
            this.Cmg = i, this.oTg(i), this.Img(), this.mmg?.SelectGridProxy(t, !1)
        }, this.Jvt = () => {
            var i;
            (this.rTg ?? 0) === (this.pmg ?? 0) ? (this.nTg(), this.CloseMe()) : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(434)).FunctionMap.set(1, () => {
                this.rTg = this.pmg, void 0 !== this.E0 && this.wmg(this.E0, this.pmg ?? 0), this.nTg(), this.CloseMe()
            }), i.FunctionMap.set(2, () => {
                this.pmg = this.rTg, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplayUpdated_Tips"), this.nTg(), this.CloseMe()
            }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
        }, this.Rmg = () => {
            void 0 !== this.Cmg && this.pmg !== this.Cmg && (void 0 !== this.pmg && this.Lmg(this.pmg, !1), this.pmg = this.Cmg, this.Lmg(this.Cmg, !0), this.oTg(this.pmg), this.Img(), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplayUpdated_Tips"))
        }, this.Pmg = () => {
            void 0 !== this.Cmg && this.pmg === this.Cmg && (this.pmg = void 0, this.rTg = void 0, this.Lmg(this.Cmg, !1), this.Amg(this.E0)?.HideSkeletalMeshComponent(), this.Img())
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
            [8, this.Pmg]
        ]
    }
    async OnBeforeStartAsync() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor();
        var i, t = this.OpenParam,
            t = (this.E0 = t.TargetPhantomExhibitEntity, await this.Dmg(), this.GetItem(7)),
            t = (t && (this.t3g = new ButtonItem_1.ButtonItem(t), this.t3g.SetFunction(this.Rmg)), this.Amg(this.E0));
        t && (i = this.Umg(), this.ymg = t.GetItemId(), this.pmg = this.ymg, this.rTg = this.pmg, this.cvg = i ? phantomExhibitBodySizeRecord[i] : 1, this.xmg(), this.Bmg())
    }
    OnBeforeShow() {
        this.kmg()
    }
    OnBeforeDestroy() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this.gmg?.ClearData(44)
    }
    xmg() {
        var i = this.GetLoopScrollViewComponent(2),
            t = this.GetItem(3)?.GetOwner();
        i && t && (this.mmg = new LoopScrollView_1.LoopScrollView(i, t, this.Smg))
    }
    Bmg() {
        var i = this.GetItem(4);
        i && (this.gmg = new FilterSortEntrance_1.FilterSortEntrance(i, this.FNt))
    }
    kmg() {
        var i, t = [];
        for (const e of ConfigManager_1.ConfigManager.SpringManorConfig.GetPhantomExtraConfigByBodySize(this.cvg)) ModelManager_1.ModelManager.CalabashModel.CheckCalabashMonsterUnlocked(e.Id) && (i = ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigByMonsterId(e.Id)) && t.push(i.Id);
        this.gmg ? this.gmg.UpdateData(52, t) : this.Emg(t)
    }
    Emg(i) {
        var t = 0 < i.length;
        this.GetItem(1)?.SetUIActive(!t);
        let e = void 0;
        var r = [];
        for (const h of i) {
            var o, s = ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(h);
            s && (s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(s.MonsterId)) && 0 !== s.length && (s = s[0], o = this.pmg === s.ItemId, s = {
                PhantomId: s.ItemId,
                IsSelected: o
            }, o ? e = s : r.push(s))
        }
        e ? this.fmg = [e, ...r] : this.fmg = r, this.mmg.RefreshByData(this.fmg, void 0, void 0, !0), t && 0 < this.fmg.length ? (this.mmg.ScrollToGridIndex(0, !1), this.mmg.SelectGridProxy(0, !1), this.Cmg = this.fmg[0]?.PhantomId, this.oTg(this.Cmg)) : (this.mmg.DeselectCurrentGridProxy(), this.Cmg = void 0), this.Img()
    }
    Img() {
        var i = void 0 !== this.Cmg,
            t = i && void 0 !== this.pmg && this.pmg === this.Cmg,
            i = (this.t3g?.SetUiActive(i && !t), this.GetButton(8)?.RootUIComp.SetUIActive(i && t), !t && this.pmg);
        this.t3g && (i ? this.t3g.SetShowText("Text_PhantomExhibitionReplace_Text") : this.t3g.SetShowText("Text_PhantomExhibitionEquip_Text"))
    }
    Lmg(t, e) {
        for (let i = 0; i < this.fmg.length; ++i) {
            var r = this.fmg[i];
            if (r?.PhantomId === t) {
                r.IsSelected = e, this.mmg?.RefreshGridProxy(i);
                break
            }
        }
    }
    oTg(i) {
        void 0 !== this.E0 && (this.rTg = i, this.wmg(this.E0, i))
    }
    async Dmg() {
        var i, t = this.GetItem(0);
        t && (await (i = new PopupCaptionItem_1.PopupCaptionItem).CreateThenShowByActorAsync(t.GetOwner()), i.SetCloseCallBack(this.Jvt), i.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1.PHANTOM_EXHIBIT_HELP_ID)
        }))
    }
    wmg(i, t) {
        var e = this.Amg(i);
        return !!e && (0 === t ? this.Amg(i)?.HideSkeletalMeshComponent() : e.RefreshSkeletalMeshComponent(t), !0)
    }
    bmg(i) {
        var t, i = i ?? this.pmg;
        return void 0 !== this.E0 && void 0 !== i && 0 !== i && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0)) ? (i = i, [{
            F4n: MathUtils_1.MathUtils.NumberToLong(t.CreatureDataId),
            L8n: i
        }]) : []
    }
    Umg() {
        return (this.Amg(this.E0)?.GetExhibitConfig())?.PhantomSize
    }
    Amg(i) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i);
        if (t) {
            t = t.Entity.GetComponent(344);
            if (t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58, `刷新场景物品展示模型失败，PbDataId: ${i}，Entity没有ActorComponent`)
        }
    }
    nTg() {
        var i = this.pmg ?? 0;
        i !== this.ymg && (i = this.bmg(i), ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController.RequestExhibitionSave(i))
    }
}
exports.SpringManorPhantomExhibitView = SpringManorPhantomExhibitView;
//# sourceMappingURL=SpringManorPhantomExhibitView.js.map