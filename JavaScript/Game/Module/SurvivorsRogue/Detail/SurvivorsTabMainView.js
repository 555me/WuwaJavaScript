"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTabMainView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    SurvivorsItemDetailTabView_1 = require("./SurvivorsItemDetailTabView"),
    SurvivorsRoleDetailTabView_1 = require("./SurvivorsRoleDetailTabView"),
    SurvivorsTabMainTabItem_1 = require("./SurvivorsTabMainTabItem"),
    SurvivorsWeaponDetailTabView_1 = require("./SurvivorsWeaponDetailTabView"),
    TAB_STEP_LEFT = -1,
    TAB_STEP_RIGHT = 1;
class SurvivorsTabMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.jFd = void 0, this.HFd = [], this.$Fd = -1, this.Tqd = void 0, this.WFd =
            void 0, this.QFd = void 0, this.KFd = void 0, this._Ba = [], this.XFd = void 0, this.YFd = void 0,
            this.zFd = void 0, this.JFd = void 0, this.ZFd = () => new SurvivorsTabMainTabItem_1
            .SurvivorsTabMainTabItem, this.eNd = () => {
                this.b7e(TAB_STEP_LEFT)
            }, this.tNd = () => {
                this.b7e(TAB_STEP_RIGHT)
            }, this.iNd = () => {
                this.rNd(0), this.oNd(0)
            }, this.nNd = () => {
                this.rNd(2), this.oNd(2)
            }, this.sNd = i => {
                this.rNd(1), this.oNd(1), this.QFd?.RefreshByData(this.jFd[i].WeaponData)
            }, this.I5t = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.tNd],
            [7, this.eNd]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        i.push(this.sso()), i.push(this.C3d()), this.Tqd = new PopupCaptionItem_1.PopupCaptionItem, i.push(this
            .Tqd.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), i.push(ControllerHolder_1.ControllerHolder.SurvivorsRogueController
            .RequestWeaponInfoUpdate()), await Promise.all(i)
    }
    OnStart() {
        this.cQa(), this.RefreshTabs(), this.lNd()
    }
    OnBeforeDestroy() {
        this._Ba?.forEach(i => {
            i.Clear()
        }), this._Ba = void 0
    }
    lNd() {
        const e = this.OpenParam;
        if (e) switch (e.SkipTabType) {
            case 1: {
                let i = void 0;
                (i = e.SkipWeaponId ? this.jFd?.findIndex(i => i.WeaponData?.ConfigId === e.SkipWeaponId) :
                    i) && -1 !== i || (i = e.SkipTabIndex), this.JFd?.GetTabItemByIndex(i ?? 0)
                    ?.SetForceSwitch(1, !0)
            }
            break;
            case 2:
                this.zFd?.SetForceSwitch(1, !0);
                break;
            default:
                this.YFd?.SetForceSwitch(1, !0)
        } else this.YFd?.SetForceSwitch(1, !0)
    }
    async C3d() {
        var i = [];
        this.WFd = new SurvivorsRoleDetailTabView_1.SurvivorsRoleDetailTabView, this.HFd.push(this.WFd), i.push(
                this.WFd.CreateByResourceIdAsync("UiItem_SurvivorsRoleDetail", this.GetItem(1))), this.QFd =
            new SurvivorsWeaponDetailTabView_1.SurvivorsWeaponDetailTabView, this.HFd.push(this.QFd), i.push(
                this.QFd.CreateByResourceIdAsync("UiItem_SurvivorsWeaponDetail", this.GetItem(1))), this.KFd =
            new SurvivorsItemDetailTabView_1.SurvivorsItemDetailTabView, this.HFd.push(this.KFd), i.push(this
                .KFd.CreateByResourceIdAsync("UiItem_SurvivorsItemDetail", this.GetItem(1))), await Promise.all(
                i), this._Ba?.push(new LevelSequencePlayer_1.LevelSequencePlayer(this.WFd.GetRootItem())), this
            ._Ba?.push(new LevelSequencePlayer_1.LevelSequencePlayer(this.QFd.GetRootItem())), this._Ba?.push(
                new LevelSequencePlayer_1.LevelSequencePlayer(this.KFd.GetRootItem()))
    }
    async sso() {
        var i = [];
        this.YFd = new SurvivorsTabMainTabItem_1.SurvivorsTabMainTabItem, this.YFd.SetSelectedCallBack(this
            .iNd), this.YFd.SetCanExecuteChange((i, e) => e || 0 !== this.XFd), i.push(this.YFd
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.zFd = new SurvivorsTabMainTabItem_1.SurvivorsTabMainTabItem, this.zFd
            .SetSelectedCallBack(this.nNd), this.zFd.SetCanExecuteChange((i, e) => e || 2 !== this.XFd), i.push(
                this.zFd.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.JFd = new TabComponent_1.TabComponent(this.GetItem(2), this.ZFd, this
                .sNd, void 0), this.jFd = ModelManager_1.ModelManager.SurvivorsRogueModel.GainData
            .GetWeaponGridDataList(), i.push(this.JFd.RefreshTabItemByLengthAsync(this.jFd.length)),
            await Promise.all(i)
    }
    RefreshTabs() {
        const s = this.JFd.GetTabItemMap();
        this.jFd?.forEach((i, e) => {
                var t, e = s.get(e);
                i.IsDisable ? e?.RefreshTabState(0) : i.IsLock ? (e?.RefreshTabState(1), e
                    ?.RefreshUnlockWave(i.UnlockBatch)) : (t = ConfigManager_1.ConfigManager
                    .SurvivorsRogueConfig.GetSurvivorsWeapon(i.WeaponData.ConfigId), e?.RefreshInfo(t
                        .Icon, i.WeaponData.Data.F6n), e?.RefreshTabState(2))
            }), this.YFd?.SetTextById("SurvivorCharacterAttributeInterface_Name"), this.YFd?.RefreshTabState(2),
            this.zFd?.SetTextById("Text_Prop_Text"), this.zFd?.RefreshTabState(2)
    }
    cQa() {
        this.Tqd?.SetCloseCallBack(this.I5t), this.Tqd?.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.SurvivorsRogueController.OpenRogueHelp()
        });
        var i = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData?.LocalConfig;
        i && this.Tqd?.SetTitleLocalText(i.Title)
    }
    oNd(i) {
        var e;
        i !== this.$Fd && (0 <= (e = this.$Fd) && this.HFd[e].SetUiActive(!1), this.$Fd = i, this.HFd[i]
            .SetUiActive(!0), (e = this._Ba?.[i])
            ?.StopCurrentSequence(), e?.PlayLevelSequenceByName("Start"))
    }
    rNd(i) {
        if (void 0 !== this.XFd && this.XFd !== i) switch (this.XFd) {
            case 0:
                this.YFd?.SetForceSwitch(0, !1);
                break;
            case 2:
                this.zFd?.SetForceSwitch(0, !1);
                break;
            case 1:
                this.JFd?.ResetSelectIndex()
        }
        this.XFd = i
    }
    b7e(i) {
        var e = this.XFd;
        0 === e ? this.uNd(i) : 2 === e ? this.cNd(i) : this.dNd(i)
    }
    uNd(i) {
        i === TAB_STEP_LEFT ? this.zFd?.SetForceSwitch(1, !0) : i === TAB_STEP_RIGHT && (-1 === this.mNd() ?
            this.zFd?.SetForceSwitch(1, !0) : this.JFd?.SelectToggleByIndex(0))
    }
    cNd(i) {
        i === TAB_STEP_RIGHT ? this.YFd?.SetForceSwitch(1, !0) : i === TAB_STEP_LEFT && (-1 === (i = this
        .mNd()) ? this.YFd?.SetForceSwitch(1, !0) : this.JFd?.SelectToggleByIndex(i))
    }
    dNd(i) {
        var e = this.JFd.GetSelectedIndex(),
            t = this.mNd();
        0 === e && i === TAB_STEP_LEFT ? (this.JFd?.ResetSelectIndex(), this.YFd?.SetForceSwitch(1, !0)) : t <=
            e && i === TAB_STEP_RIGHT ? (this.JFd?.ResetSelectIndex(), this.zFd?.SetForceSwitch(1, !0)) : this
            .JFd?.SelectToggleByIndex(e + i)
    }
    mNd() {
        let t = -1;
        return this.jFd?.forEach((i, e) => {
            i.IsLock || i.IsDisable || (t = e)
        }), t
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var e, t;
        if (!(i.length <= 1)) return e = i[0], i = i[1], "WeaponPage" === e ? (t = this.QFd?.GetGuideUiItem(
            i)) ? [t, t] : void 0 : "RolePage" === e ? (t = this.WFd?.GetGuideUiItem(i)) ? [t, t] : void 0 :
            "ItemPage" === e && (t = this.KFd?.GetGuideUiItem(i)) ? [t, t] : void 0
    }
}
exports.SurvivorsTabMainView = SurvivorsTabMainView;
//# sourceMappingURL=SurvivorsTabMainView.js.map
