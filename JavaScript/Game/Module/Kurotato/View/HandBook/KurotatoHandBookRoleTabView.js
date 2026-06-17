"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoHandBookRolePanel = exports.KurotatoHandBookRoleTabView = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid"),
    KurotatoRoleGridItem_1 = require("../RoleSelect/KurotatoRoleGridItem"),
    INIT_WEAPON_MAX_NUM = 4;
class KurotatoHandBookRoleTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.MTp = new KurotatoHandBookRolePanel
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.MTp.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner(), this.ExtraParams)
    }
    OnShowUiTabViewFromToggle() {
        this.GetTabBehavior(UiTabSequence_1.UiTabSequence)
            ?.PlaySequence("Change"), this.MTp.RefreshRoleList()
    }
    OnShowUiTabViewFromView() {
        this.MTp.RefreshRoleList()
    }
    HideUiTabView(e) {
        super.HideUiTabView(e), ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
            .GetActivityData()
            .ReadRoleRedDot()
    }
}
exports.KurotatoHandBookRoleTabView = KurotatoHandBookRoleTabView;
class KurotatoHandBookRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ETp = void 0, this.ITp = void 0, this.dFe = 0, this.Wke = [], this.B61 =
            void 0, this.xdC = void 0, this.BZa = void 0, this.OnCloseView = void 0, this.SPe = void 0, this
            .TTp = async i => {
                this.dFe = i;
                var e = this.Wke.findIndex(e => e === i);
                this.B61?.SelectGridProxy(e), this.SPe?.PlayLevelSequenceByName("Switch"), await this.Og()
            }, this.uyi = () => {
                var e = new KurotatoRoleGridItem_1.KurotatoRoleGridItem;
                return e.IsHandBookContext = !0, e.SetToggleClickCallback(e => {
                    this.TTp(e)
                }), e
            }, this.RTp = i => {
                var e = this.ETp.GetKurotatoRoleData(this.dFe),
                    t = e.InitWeaponIds.map(e => ({
                        CardType: 0,
                        SelectId: e,
                        IsConfigId: !0
                    })),
                    o = e.InitItemIds.map(e => ({
                        CardType: 1,
                        SelectId: e,
                        IsConfigId: !0
                    })),
                    t = [...t, ...o],
                    o = [...e.InitWeaponIds, ...e.InitItemIds];
                UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", {
                    Index: o.findIndex(e => e === i.Id),
                    CardData: t,
                    IsOutSide: !0
                })
            }, this.Bqe = () => {
                const t = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
                return t.BindCallback((e, i) => {
                    1 === i && (0 !== e.Id && this.RTp(e), t.GetItemGridExtendToggle()
                        .SetToggleState(0, !1))
                }), t
            }, this.LTp = () => {
                var e = this.ETp.GetKurotatoRoleData(this.dFe)
                    .ConditionId,
                    i = [];
                for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(e)) {
                    var t, o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                    let e = -1;
                    o.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId),
                        e = t.SkipName), i.push({
                        ConditionId: r,
                        ConditionTextId: o.Description,
                        IsFinished: ControllerHolder_1.ControllerHolder.LevelGeneralController
                            .CheckCondition(r.toString(), void 0, !1),
                        AccessId: o.AccessId,
                        AccessType: e
                    })
                }
                UiManager_1.UiManager.OpenView("CommonConditionView", new ConditionGroupData_1
                    .ConditionGroupData(e, i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem],
            [12, UE.UIArtText],
            [13, UE.UITexture],
            [14, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ETp = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
            .GetActivityData();
        var e = this.OpenParam,
            e = (this.ITp = e.LevelSelectViewData, this.OnCloseView = e.OnCloseView, this.B61 =
                new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
                    .GetOwner(), this.uyi), this.xdC = new GenericLayout_1.GenericLayout(this.GetLayoutBase(5),
                    this.Bqe), []);
        this.Wke = this.ETp.GetKurotatoRoleList()
            .map(e => e.Id), e.push(this.B61.RefreshByDataAsync(this.Wke, !0)), this.BZa =
            new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.BZa.ButtonCallBack = this.LTp, e
            .push(this.BZa.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner())), await Promise.all(e), this.dFe = this.ITp?.RoleId ?? this.Wke[0], await this.TTp(
                this.dFe), this.GetItem(14)
            ?.SetUIActive(!1), this.GetButton(10)
            ?.RootUIComp.SetUIActive(!1)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.SPe?.Clear()
    }
    async Og() {
        for (var e = this.ETp.GetKurotatoRoleData(this.dFe), i = this.GetSpine(2), t = i.GetOwner()
                .GetComponentByClass(UE.UIItem.StaticClass()), o = ConfigManager_1.ConfigManager.SkinConfig
                .GetRoleSkinConfig(e.RealRoleSkinId), r = o.FormationSpineAtlas, s = o
                .FormationSpineSkeletonData, o = o.SpineParam, r = (await this.SetSpineAssetByPath(r, s, i), i
                    .SetAnimation(0, "idle", !0), t.SetAnchorOffsetX(o[0]), t.SetAnchorOffsetY(o[1]), t
                    .SetUIItemScale(new UE.Vector(o[2], o[2], o[2])), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(3), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Desc, ...e
                        .DescParam), e.InitWeaponIds.map(e => ({
                        Type: 0,
                        Id: e,
                        IncId: 0,
                        Count: 0
                    }))), s = e.InitItemIds.map(e => ({
                    Type: 1,
                    Id: e,
                    IncId: 0,
                    Count: 0
                })), a = [...r, ...s]; a.length < INIT_WEAPON_MAX_NUM;) a.push({
            Type: 0,
            Id: 0,
            IncId: 0,
            Count: 0
        });
        this.xdC?.RefreshByData(a), this.BZa?.SetUiActive(!e.IsUnLock), this.BZa?.SetButtonVisible(!e.IsUnLock),
            e.IsUnLock || (i = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e
                .ConditionId), this.BZa?.SetTextByTextId(i)), this.bTp()
    }
    bTp() {
        var e = this.ETp.GetKurotatoRoleData(this.dFe);
        if (this.GetItem(11)
            ?.SetUIActive(e.HasHistory), e.HasHistory) {
            this.GetArtText(12)
                ?.SetText(e.HistoryWave.toString());
            for (const i of ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveLevelConfigList())
                if (i.WaveRange[0] <= e.HistoryWave && e.HistoryWave <= i.WaveRange[1]) {
                    this.SetTextureByPath(i.Icon, this.GetTexture(13));
                    break
                }
        }
    }
    RefreshRoleList() {
        this.B61?.RefreshAllGridProxies()
    }
}
exports.KurotatoHandBookRolePanel = KurotatoHandBookRolePanel;
//# sourceMappingURL=KurotatoHandBookRoleTabView.js.map
