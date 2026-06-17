"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerHeadItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerHpItem_1 = require("./GuessJokerHpItem");
class GuessJokerHeadItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RoleData = void 0, this.K2f = void 0, this.gQl = !1, this.wmo = -1, this
            .N9g = !1, this.$pt = void 0, this.VXg = void 0, this.IDg = new Map, this.Mxe = e => {
                var i = this.IDg.get(e);
                i && (i(), this.IDg.delete(e))
            }, this.X2f = () => new GuessJokerHpItem_1.GuessJokerHpItem, this._Cu = () => {
                var e;
                this.gQl || this.YLe ? (e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(this
                        .wmo)) && (e = e.HelpId) && ControllerHolder_1.ControllerHolder.HelpController
                    .OpenHelpById(e) : this.N9g || (e = !this.GetItem(13)
                        .bIsUIActive, this.ShowLockSkillTips(e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIButtonComponent],
            [11, UE.UISprite],
            [12, UE.UITexture],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [10, this._Cu]
        ]
    }
    OnStart() {
        this.K2f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.X2f, this.GetItem(3)
                .GetOwner()), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .VXg = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetButton(10)
                .RootUIComp), this.$pt.BindSequenceCloseEvent(this.Mxe), this.VXg.BindSequenceCloseEvent(this
                .Mxe)
    }
    SetRoleData(e) {
        this.RoleData = e, this.InitView()
    }
    get Hp() {
        return this.RoleData?.GetHp() ?? 0
    }
    InitView() {
        if (this.RoleData) {
            var i = this.RoleData.GetPlayerType();
            let e = 0;
            e = 0 === i ? ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId() : ModelManager_1
                .ModelManager.GuessJokerGamePlayModel.GetRoleId();
            var i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
                i = (i && this.SetRoleIcon(i.RoleHeadIconCircle, this.GetTexture(1), e), ModelManager_1
                    .ModelManager.GuessJokerGamePlayModel.IsFinish),
                t = (this.SetSkillUnlock(i), new Array(this.RoleData?.GetMaxHp() ?? 0)
                    .fill(!1)),
                s = this.RoleData?.GetHp() ?? 0;
            for (let e = 0; e < s; e++) t[e] = !0;
            this.K2f.RefreshByData(t), this.GetItem(5)
                .SetUIActive(!1)
        }
    }
    UpdateHp(e) {
        let i = "PlayerHit";
        this.YLe && (i = "MeHit"), this.PlayHeadSequence(i, () => {
            var i = new Array(this.RoleData?.GetMaxHp() ?? 0)
                .fill(!1),
                t = this.RoleData?.GetHp() ?? 0;
            for (let e = 0; e < t; e++) i[e] = !0;
            this.K2f.RefreshByData(i), t <= 0 ? this.PlayHeadSequence("Kill", e) : e?.()
        })
    }
    SetSkillUnlock(e) {
        e = (this.gQl = e) || this.YLe;
        e && this.e4g(), this.GetSprite(11)
            .SetUIActive(!e), this.GetTexture(12)
            .SetUIActive(e), e && this.ShowLockSkillTips(!1)
    }
    e4g() {
        if (this.RoleData) {
            var i = this.RoleData.GetPlayerType();
            let e = -1;
            e = 0 === i ? GuessJokerDefine_1.GUESS_JOKER_PLAYER_SKILL_ID : ModelManager_1.ModelManager
                .GuessJokerGamePlayModel.GetAiSkillId(), this.wmo = e;
            i = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(e);
            if (i) {
                const t = this.GetTexture(12)
                    .GetOwner()
                    .GetComponentByClass(UE.UITextureTransitionComponent.StaticClass());
                this.SetTextureByPath(i.WhiteSkillIconPath, this.GetTexture(12), void 0, () => {
                    t.SetAllStateTexture(this.GetTexture(12)
                        .GetTexture())
                })
            }
        }
    }
    PlayHeadSequence(e, i) {
        this.$pt?.PlaySequencePurely(e), i && this.IDg.set(e, i)
    }
    SetSelfRound(e) {
        e ? (this.GetItem(5)
            .SetUIActive(!0), this.PlayHeadSequence("Sle")) : this.PlayHeadSequence("Unsle", () => {
            this.GetItem(5)
                .SetUIActive(!1)
        })
    }
    HXg(e, i) {
        this.VXg?.PlaySequencePurely(e), i && this.IDg.set(e, i)
    }
    SetDialogueText(e) {
        this.YLe && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e)
    }
    SetDialogueItemActive(e, i) {
        this.YLe && (e ? (this.GetItem(8)
            .SetUIActive(!0), this.PlayHeadSequence("WordShow", i)) : this.PlayHeadSequence("WordHide",
            () => {
                this.GetItem(8)
                    .SetUIActive(!1), i?.()
            }))
    }
    ShowLockSkillTips(e) {
        this.N9g || (this.N9g = !0, e ? (this.GetItem(13)
            .SetUIActive(!0), this.N9g = !1, this.HXg("TipsShow")) : (this.N9g = !1, this.HXg(
            "TipsHide", () => {
                this.GetItem(13)
                    .SetUIActive(!1)
            })))
    }
    get YLe() {
        return 0 === this.RoleData?.GetPlayerType()
    }
}
exports.GuessJokerHeadItem = GuessJokerHeadItem;
//# sourceMappingURL=GuessJokerHeadItem.js.map
