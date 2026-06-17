"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    RoleSkillBranchItem_1 = require("./RoleSkillBranchItem"),
    RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem_1 = require(
        "./RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem"),
    RoleSkillInnerSkillAndOuterAttributeItem_1 = require("./RoleSkillInnerSkillAndOuterAttributeItem"),
    RoleSkillOuterPassiveSkillItem_1 = require("./RoleSkillOuterPassiveSkillItem");
class RoleSkillTreeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.vdo = void 0, this.Mdo = void 0, this.Edo = void 0, this.Sdo =
            void 0, this.$pt = void 0, this.aIm = void 0, this.k$f = void 0, this.y9f = !1, this.ydo = () => {
                var e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.dFe);
                UiManager_1.UiManager.OpenView("RoleSkillInputView", e)
            }, this.UpdateRole = e => {
                this.dFe = e, this.Refresh()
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
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.ydo]
        ]
    }
    async OnBeforeStartAsync() {
        await this.XWd(), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async XWd() {
        this.vdo = new RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem_1
            .RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem, this.vdo.SetSkillBranchEnable(this.y9f);
        var e = this.vdo.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()),
            i = (this.Edo = new RoleSkillOuterPassiveSkillItem_1.RoleSkillOuterPassiveSkillItem, this.Edo
                .SetSkillBranchEnable(this.y9f), this.Edo.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())),
            t = (this.aIm = new RoleSkillOuterPassiveSkillItem_1.RoleSkillOuterPassiveSkillItem, this.aIm
                .SetSkillBranchEnable(this.y9f), this.aIm.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())),
            s = this.Bdo(),
            l = this.q$f();
        await Promise.all([e, i, t, s, l])
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.dFe);
        this.RefreshRole(e.GetRoleSkillTreeConfig()), this.C9f()
    }
    async Bdo() {
        var i = [1, 2, 3, 4],
            t = (this.Mdo = new Array(i.length), []);
        for (let e = 0; e < i.length; e++) {
            var s = i[e],
                l = new RoleSkillInnerSkillAndOuterAttributeItem_1.RoleSkillInnerSkillAndOuterAttributeItem,
                s = (l.SetSkillBranchEnable(this.y9f), l.CreateThenShowByActorAsync(this.GetItem(s)
                    .GetOwner()));
            this.Mdo[e] = l, t.push(s)
        }
        await Promise.all(t)
    }
    async q$f() {
        this.k$f = new RoleSkillBranchItem_1.RoleSkillBranchItem, await this.k$f.CreateByActorAsync(this
            .GetItem(8)
            .GetOwner())
    }
    SelectSkillItem(e, i = !1) {
        e === this.Sdo ? this.Sdo.SetToggleState(1) : (this.Sdo?.SetToggleState(0), this.Sdo = e, this.Sdo
            .SetToggleState(1, i))
    }
    CancelToggleSelect() {
        this.Sdo?.SetToggleState(0), this.Sdo = void 0
    }
    OnSkillNodeLevelUp(e) {
        this.Ddo(e)
    }
    OnAddCommonItemList() {
        this.Refresh()
    }
    Ddo(e) {
        this.vdo.OnNodeLevelChange(e);
        for (const i of this.Mdo) i.OnNodeLevelChange(e);
        this.Edo.OnNodeLevelChange(e), this.aIm?.OnNodeLevelChange(e)
    }
    OnAttributeNodeActive(e) {
        this.Ddo(e)
    }
    SetSkillInputButtonVisible(e) {
        this.GetButton(6)
            .GetRootComponent()
            .SetUIActive(e)
    }
    RefreshRole(e) {
        for (const i of e) switch (i.NodeType) {
            case 1:
                this.vdo.Update(this.dFe, i.Id);
                break;
            case 2:
                i.Coordinate <= this.Mdo.length && this.Mdo[i.Coordinate - 1]?.Update(this.dFe, i.Id);
                break;
            case 4:
                break;
            case 3:
                8 === i.NodeIndex ? this.Edo?.Update(this.dFe, i.Id) : 17 === i.NodeIndex && this.aIm
                    ?.Update(this.dFe, i.Id)
        }
    }
    PlayItemSequence(e) {
        this.$pt.PlayOrReplaySequenceByName(e)
    }
    async PlayItemSequenceAsync(e) {
        await this.$pt.PlaySequenceAsync(e, new CustomPromise_1.CustomPromise)
    }
    GetSkillItemByIndex(e) {
        if (this.aIm) {
            var i = this.aIm.GetSkillTreeNodeConfig();
            if (i && e === i.NodeIndex) return this.aIm
        }
        if (this.Edo) {
            i = this.Edo.GetSkillTreeNodeConfig();
            if (i && e === i.NodeIndex) return this.Edo
        }
        for (const l of this.Mdo)
            for (const r of l.GetSkillNodeItems())
                if (r) {
                    var t = r.GetSkillTreeNodeConfig();
                    if (t && e === t.NodeIndex) return r
                } for (const h of this.vdo.GetSkillNodeItems())
            if (h) {
                var s = h.GetSkillTreeNodeConfig();
                if (s && e === s.NodeIndex) return h
            }
    }
    GetCurrentSelectedSkillItem() {
        return this.Sdo
    }
    C9f() {
        this.k$f.Refresh(this.dFe, this.y9f)
    }
    OnRoleSkillBranchChanged() {
        if (this.C9f(), this.vdo?.OnSkillBranchChanged(), this.Edo?.OnSkillBranchChanged(), this.aIm
            ?.OnSkillBranchChanged(), this.Mdo)
            for (const e of this.Mdo) e.OnSkillBranchChanged()
    }
    SetEnableSwitchBranch(e) {
        this.y9f = e
    }
    SetSkillBranchVisible(e, i) {
        this.k$f?.SetSkillBranchVisible(e, i)
    }
    SetSkillBranchTipsVisible(e) {
        this.k$f?.SetSkillBranchTipsVisible(e)
    }
    RefreshAllShowTags() {
        for (const e of this.vdo.GetSkillNodeItems()) e.RefreshShowTag();
        for (const i of this.Mdo)
            for (const t of i.GetSkillNodeItems()) t.RefreshShowTag();
        this.Edo?.RefreshShowTag(), this.aIm?.RefreshShowTag()
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("FirstDoubleTag" === e[0]) {
            let e = void 0;
            do {
                if (e = this.vdo?.FindDoubleTagSkillTog()) break;
                for (const i of this.Mdo)
                    if (e = i.FindDoubleTagSkillTog()) break
            } while (0);
            return e ? [e, e] : void 0
        }
    }
}
exports.RoleSkillTreeItem = RoleSkillTreeItem;
//# sourceMappingURL=RoleSkillTreeItem.js.map
