"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    RoleSkillBranchItem_1 = require("./RoleSkillBranchItem"),
    RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem_1 = require("./RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem"),
    RoleSkillInnerSkillAndOuterAttributeItem_1 = require("./RoleSkillInnerSkillAndOuterAttributeItem"),
    RoleSkillOuterPassiveSkillItem_1 = require("./RoleSkillOuterPassiveSkillItem"),
    RoleSkillOuterWeakBreakAttributeItem_1 = require("./RoleSkillOuterWeakBreakAttributeItem");
class RoleSkillTreeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.vdo = void 0, this.Mdo = void 0, this.Edo = void 0, this.Sdo = void 0, this.$pt = void 0, this.kIm = void 0, this.qIm = void 0, this.DFm = !1, this.E4f = void 0, this.$Ff = !1, this.ydo = () => {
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
            [8, UE.UIItem],
            [7, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.ydo]
        ]
    }
    async OnBeforeStartAsync() {
        await this.XWd(), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async XWd() {
        var e, i, t, s, r, l;
        this.GetItem(7) ? (this.vdo = new RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem_1.RoleSkillInnerPassiveSkillAndOuterPassiveSkillItem, this.vdo.SetSkillBranchEnable(this.$Ff), e = this.vdo.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.Edo = new RoleSkillOuterPassiveSkillItem_1.RoleSkillOuterPassiveSkillItem, this.Edo.SetSkillBranchEnable(this.$Ff), i = this.Edo.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.kIm = new RoleSkillOuterPassiveSkillItem_1.RoleSkillOuterPassiveSkillItem, this.kIm.SetSkillBranchEnable(this.$Ff), t = this.kIm.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.qIm = new RoleSkillOuterWeakBreakAttributeItem_1.RoleSkillOuterWeakBreakAttributeItem, this.qIm.SetSkillBranchEnable(this.$Ff), s = this.qIm.CreateThenShowByActorAsync(this.GetItem(10).GetOwner()), r = this.Bdo(), l = this.I4f(), await Promise.all([e, i, t, s, r, l])) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 43, "NormalSkillSlot未定义，无法初始化OuterPassiveSkillItem!")
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.dFe);
        this.RefreshRole(e.GetRoleSkillTreeConfig()), this.VFf()
    }
    async Bdo() {
        var i = [1, 2, 3, 4],
            t = (this.Mdo = new Array(i.length), []);
        for (let e = 0; e < i.length; e++) {
            var s = i[e],
                r = new RoleSkillInnerSkillAndOuterAttributeItem_1.RoleSkillInnerSkillAndOuterAttributeItem,
                s = (r.SetSkillBranchEnable(this.$Ff), r.CreateThenShowByActorAsync(this.GetItem(s).GetOwner()));
            this.Mdo[e] = r, t.push(s)
        }
        await Promise.all(t)
    }
    async I4f() {
        this.E4f = new RoleSkillBranchItem_1.RoleSkillBranchItem, await this.E4f.CreateByActorAsync(this.GetItem(11).GetOwner())
    }
    SelectSkillItem(e, i = !1) {
        e === this.Sdo ? this.Sdo.SetToggleState(1) : (this.Sdo?.SetToggleState(0), this.Sdo = e, this.Sdo.SetToggleState(1, i))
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
        this.Edo.OnNodeLevelChange(e), this.qIm?.OnNodeLevelChange(e)
    }
    OnAttributeNodeActive(e) {
        this.Ddo(e)
    }
    SetSkillInputButtonVisible(e) {
        this.GetButton(6).GetRootComponent().SetUIActive(e)
    }
    OIm(e) {
        for (const t of e)
            if (0 < t.SkillId) {
                var i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(t.SkillId);
                if (i && i.SkillType === EditFormationDefine_1.FRAGILE_SKILL_TYPE) return !0
            } return !1
    }
    GIm(e) {
        var i = this.GetItem(8),
            t = this.GetItem(7);
        i?.SetUIActive(e), t?.SetUIActive(!e)
    }
    RefreshRole(e) {
        this.DFm = this.OIm(e), this.GIm(this.DFm);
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
                void 0 !== i.ParentNodes && 0 !== i.ParentNodes.length || this.GetOuterPassiveSkillItem()?.Update(this.dFe, i.Id);
                break;
            case 5:
                this.DFm && this.qIm?.Update(this.dFe, i.Id)
        }
    }
    GetOuterPassiveSkillItem() {
        return this.DFm ? this.kIm : this.Edo
    }
    PlayItemSequence(e) {
        this.$pt.PlayOrReplaySequenceByName(e)
    }
    async PlayItemSequenceAsync(e) {
        await this.$pt.PlaySequenceAsync(e, new CustomPromise_1.CustomPromise)
    }
    GetSkillItemByIndex(e) {
        if (this.DFm && this.qIm) {
            var i = this.qIm.GetSkillTreeNodeConfig();
            if (i && e === i.NodeIndex) return this.qIm
        }
        i = this.GetOuterPassiveSkillItem();
        if (i) {
            var t = i.GetSkillTreeNodeConfig();
            if (t && e === t.NodeIndex) return i
        }
        for (const l of this.Mdo)
            for (const h of l.GetSkillNodeItems())
                if (h) {
                    var s = h.GetSkillTreeNodeConfig();
                    if (s && e === s.NodeIndex) return h
                } for (const a of this.vdo.GetSkillNodeItems())
            if (a) {
                var r = a.GetSkillTreeNodeConfig();
                if (r && e === r.NodeIndex) return a
            }
    }
    GetCurrentSelectedSkillItem() {
        return this.Sdo
    }
    VFf() {
        this.E4f.Refresh(this.dFe, this.$Ff)
    }
    OnRoleSkillBranchChanged() {
        if (this.VFf(), this.vdo?.OnSkillBranchChanged(), this.Edo?.OnSkillBranchChanged(), this.kIm?.OnSkillBranchChanged(), this.qIm?.OnSkillBranchChanged(), this.Mdo)
            for (const e of this.Mdo) e.OnSkillBranchChanged()
    }
    SetEnableSwitchBranch(e) {
        this.$Ff = e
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