"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeRoleCategoryItem = exports.FlagChallengeRoleCategoryItemData = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FlagChallengeRoleMediumGridItem_1 = require("./FlagChallengeRoleMediumGridItem");
class FlagChallengeRoleCategoryItemData {
    constructor() {
        this.CategoryType = void 0, this.TitleKey = "", this.RoleList = void 0, this.CanSelectRole = void 0, this
            .OnSelectRole = void 0
    }
}
exports.FlagChallengeRoleCategoryItemData = FlagChallengeRoleCategoryItemData;
class FlagChallengeRoleCategoryItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.tFe = void 0, this.Xva = void 0, this.uyi = () => {
                var e = new FlagChallengeRoleMediumGridItem_1.FlagChallengeRoleMediumGridItem;
                return e.SetOnSelectRole(this.b5t), e.SetCanSelectRole(this.nJf), e
            }, this.nJf = (e, t) => !this.Pe || !this.Pe.CanSelectRole || this.Pe.CanSelectRole(e, t), this
            .b5t = (e, t) => {
                this.Pe && this.Pe.OnSelectRole && this.Pe.OnSelectRole(e, t), this.tFe.RefreshWithoutDataSync()
            }, this.NvC = t => {
                this.Pe && this.Pe.RoleList && this.Pe.RoleList.find(e => e.GetDataId() === t) && this.tFe
                    .RefreshWithoutDataSync()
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
        var e = this.GetGridLayout(1);
        this.tFe = new GenericLayout_1.GenericLayout(e, this.uyi), this.Xva = e.GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass()), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnFlagChallengeRoleSelectCategoryUpdate, this.NvC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeRoleSelectCategoryUpdate, this
            .NvC)
    }
    Refresh(e, t, i) {
        this.Pe = e;
        var s = this.GetText(0);
        LguiUtil_1.LguiUtil.SetLocalTextNew(s, e.TitleKey), this.tFe.RefreshByData(e.RoleList ?? []), this.Xva
            ?.Play()
    }
    GetKey(e, t) {
        return e.CategoryType
    }
}
exports.FlagChallengeRoleCategoryItem = FlagChallengeRoleCategoryItem;
//# sourceMappingURL=FlagChallengeRoleCategoryItem.js.map
