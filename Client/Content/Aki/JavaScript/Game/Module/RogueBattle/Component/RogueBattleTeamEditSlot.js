"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleTeamEditSlot = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RogueBattleDefine_1 = require("../RogueBattleDefine"),
    RogueBattleTeamEditFetterIconItem_1 = require("./RogueBattleTeamEditFetterIconItem"),
    RogueBattleTokenElement_1 = require("./RogueBattleTokenElement");
class RogueBattleTeamEditSlot extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.SPe = void 0, this.ConfigId = 0, this.Index = 0, this.ElementItem = void 0, this.FetterLayout = void 0, this.OnClickCallBack = void 0, this.rV_ = () => {
            this.OnClickCallBack?.(this.Index)
        }, this.BNe = () => {
            var e = 0 === this.Index,
                t = ModelManager_1.ModelManager.RogueBattleModel.GetRogueResNewRoleFlag();
            this.GetItem(10).SetUIActive(e && t)
        }, this.Index = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.rV_]
        ]
    }
    async OnBeforeStartAsync() {
        this.ElementItem = new RogueBattleTokenElement_1.RogueBattleTokenElement, await this.ElementItem.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.FetterLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7), () => new RogueBattleTeamEditFetterIconItem_1.RogueBattleTeamEditFetterIconItem), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RogueResNewRoleFlagChange, this.BNe)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RogueResNewRoleFlagChange, this.BNe)
    }
    UpdateRoleInfo(e, t) {
        const s = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(t);
        if (this.BNe(), this.GetText(6).SetText((this.Index + 1).toString()), 0 === e) this.GetItem(1)?.SetUIActive(!1), this.XJu(e), this.ConfigId = e;
        else {
            this.GetItem(1)?.SetUIActive(!0);
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
            const r = t.GetRoleConfig();
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetIncIdByRoleId(e),
                i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(i),
                a = t.GetRoleSkinId(),
                a = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(a);
            if (r) {
                const l = this.GetSpine(2),
                    h = l.GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
                h.SetAlpha(0);
                var n = (a || r).FormationSpineAtlas,
                    o = (a || r).FormationSpineSkeletonData;
                const u = a ? a.SpineParam : [0, 0, 1];
                this.SetSpineAssetByPath(n, o, l).then(() => {
                    h.SetAlpha(1), l.SetAnimation(0, "idle", !0), h.SetAnchorOffsetX(u[0]), h.SetAnchorOffsetY(u[1]), h.SetUIItemScale(new UE.Vector(u[2], u[2], u[2]))
                }), this.ElementItem?.Refresh(r.ElementId, !1, 0), this.GetText(3).SetText(t.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "RogueRes_FightFormation_RoleLevel", ModelManager_1.ModelManager.MapRogueModel.GetRogueRoleLevel()), this.GetText(9).SetText(i.F6n.toString());
                a = new UiAsyncTask_1.UiAsyncTask("RogueBattleTeamEditSlot.UpdateRoleInfo", async () => {
                    var e = [],
                        t = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(r.Id);
                    if (t) {
                        var i = [];
                        for (const n of t.BondIds) {
                            var a = ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondDataById(n);
                            i.push({
                                OldRoleBondInfo: a,
                                NewRoleBondInfo: a,
                                AddStar: 0
                            })
                        }
                        i.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo), e.push(this.FetterLayout.RefreshByDataAsync(i))
                    }
                    await Promise.all(e);
                    t = s.On1;
                    t && this.FetterLayout.GetLayoutItemByKey(t)?.SetLinkEffectOn(!0)
                });
                this.RunAsyncTask(a), this.XJu(e), this.ConfigId = e
            }
        }
    }
    XJu(e) {
        this.ConfigId !== e && (0 === e ? (this.SPe?.StopSequenceByKey("PlayerIn", !1, !1), this.SPe?.IsPlayingSequence("PlayerOut") ? this.SPe?.ReplaySequenceByKey("PlayerOut") : this.SPe?.PlayLevelSequenceByName("PlayerOut")) : (this.SPe?.StopSequenceByKey("PlayerOut", !1, !1), this.SPe?.IsPlayingSequence("PlayerIn") ? this.SPe?.ReplaySequenceByKey("PlayerIn") : this.SPe?.PlayLevelSequenceByName("PlayerIn")))
    }
}
exports.RogueBattleTeamEditSlot = RogueBattleTeamEditSlot;
//# sourceMappingURL=RogueBattleTeamEditSlot.js.map