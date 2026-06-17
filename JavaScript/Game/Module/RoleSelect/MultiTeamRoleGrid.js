"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiTeamRoleGrid = exports.MultiTeamRoleGridContentData = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MediumItemGrid_1 = require("../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout");
class MultiTeamRoleGridContentData {
    constructor() {
        this.ShowGridAnimation = !1, this.Data = void 0, this.CurrentSelectedRoleList = [], this
            .CurrentSelectTagMap = new Map, this.OnToggleCallBack = () => {}, this.CanExecuteChangeCallBack = () =>
            !0
    }
}
exports.MultiTeamRoleGridContentData = MultiTeamRoleGridContentData;
class MultiTeamRoleGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.eGe = void 0, this.Bqe = () => {
            return new RoleGrid
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.Bqe), this.eGe
            .GetUiAnimController()
            .PlayFromIndex = 1
    }
    Refresh(t, e, i) {
        this.GetText(0)
            .ShowTextNew(t.Data.GetTitle());
        var r = [];
        for (const o of t.Data.GetShowMultiTeamRoleGridDataList()) {
            var s = new RoleGridContentData;
            s.Data = o, s.CurrentSelectedRoleList = t.CurrentSelectedRoleList, s.CurrentTagBranchId = t
                .CurrentSelectTagMap.get(o.GetRole()
                    .GetDataId()) ?? -1, s.OnToggleCallBack = t.OnToggleCallBack, s.CanExecuteChangeCallBack = t
                .CanExecuteChangeCallBack, r.push(s)
        }
        this.eGe.RefreshByData(r, void 0, t.ShowGridAnimation)
    }
}
exports.MultiTeamRoleGrid = MultiTeamRoleGrid;
class RoleGridContentData {
    constructor() {
        this.Data = void 0, this.CurrentSelectedRoleList = [], this.CurrentTagBranchId = -1, this.OnToggleCallBack =
            () => {}, this.CanExecuteChangeCallBack = () => !0
    }
}
class RoleGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.TBt = void 0, this.UB_ = void 0
    }
    OnStart() {}
    Refresh(t, e, i) {
        this.DB_(t)
    }
    async DB_(t) {
        this.TBt ? await this.TBt.Promise : (this.TBt = new CustomPromise_1.CustomPromise, this.UB_ =
            new MediumItemGrid_1.MediumItemGrid, await this.UB_.CreateByActorAsync(this.GetRootItem()
                .GetOwner()), this.TBt.SetResult()), this.UB_.SetActive(!0);
        var e = t.Data.GetRole(),
            i = e.GetLevelData(),
            r = e.GetDataId(),
            s = e.IsTrialRole(),
            o = t.Data.GetIsHighlight(),
            a = t.Data.GetIsRecommend(),
            n = t.CurrentSelectedRoleList.indexOf(r),
            d = t.Data.GetIsLock();
        let h = -1;
        h = -1 !== t.CurrentTagBranchId ? ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(r, t
            .CurrentTagBranchId) : (l = ModelManager_1.ModelManager.RoleModel
            .GetRoleSkillBranchIdInCurrentGamePlay(r), ModelManager_1.ModelManager.RoleModel
            .GetRoleBranchIndexById(r, l));
        var l = {
            Type: 2,
            ItemConfigId: r,
            SkinId: e.GetRoleSkinId(),
            IsTrialRoleVisible: s,
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [i.GetLevel()],
            HighlightIndex: o,
            ElementId: e.GetRoleConfig()
                .ElementId,
            Data: t.Data,
            IsRecommendVisible: a,
            Index: 0 <= n ? n + 1 : void 0,
            IsShowLock: d,
            IsUnRecommendVisible: t.Data?.GetIsUnRecommend(),
            SkillBranchIndex: -1 === h ? void 0 : h
        };
        this.UB_.Apply(l), this.UB_.BindOnExtendToggleStateChanged(t.OnToggleCallBack), this.UB_
            .UnBindOnCanExecuteChange(), this.UB_.SetSelected(0 <= n), this.UB_.BindOnCanExecuteChange(t
                .CanExecuteChangeCallBack)
    }
}
//# sourceMappingURL=MultiTeamRoleGrid.js.map
