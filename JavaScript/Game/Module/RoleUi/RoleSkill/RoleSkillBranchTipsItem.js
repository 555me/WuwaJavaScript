"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillBranchTipsItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RoleSkillBranchTipsContentItem_1 = require("./RoleSkillBranchTipsContentItem");
class RoleSkillBranchTipsItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.AZs = void 0, this.SPe = void 0, this.v_g = !1, this.Bqe = () =>
            new RoleSkillBranchTipsContentItem_1.RoleSkillBranchTipsContentItem, this.owt = e => {
                "Start" === e && this.GetRootItem()
                    ?.SetUIActive(!0)
            }, this.yct = e => {
                "Close" === e && this.GetRootItem()
                    ?.SetUIActive(!1)
            }
    }
    get IsTipsVisible() {
        return this.v_g
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceStartEvent(this.owt), this.SPe.BindSequenceCloseEvent(this.yct), this.AZs =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.Bqe)
    }
    RefreshView(e, i = !0) {
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchId(e),
            s = [];
        for (const n of ConfigManager_1.ConfigManager.RoleConfig.GetRoleBranchList(e)) {
            var r = {
                IconPath: n.Icon,
                TitleKey: n.Name,
                DescKey: n.Desc,
                IsHighlight: i && n.Id === t
            };
            s.push(r)
        }
        this.AZs.RefreshByData(s)
    }
    SetTipsVisible(e, i = !0) {
        this.v_g = e, i ? (this.SPe.StopCurrentSequence(!1, !0), e ? this.SPe.PlayLevelSequenceByName("Start") :
                this.SPe.PlayLevelSequenceByName("Close")) : this.GetRootItem()
            .SetUIActive(e)
    }
}
exports.RoleSkillBranchTipsItem = RoleSkillBranchTipsItem;
//# sourceMappingURL=RoleSkillBranchTipsItem.js.map
