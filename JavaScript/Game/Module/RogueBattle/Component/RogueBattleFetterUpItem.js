"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleFetterUpItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    MapRogueFetterStarLvItem_1 = require("../../MapRogue/View/Components/MapRogueFetterStarLvItem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RogueBattleFetterUpItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.TDe = void 0, this.LevelSequencePlayer = void 0, this.Pe = void 0, this.yvu =
            void 0, this.oWi = () => {
                return new MapRogueFetterStarLvItem_1.MapRogueFetterStarLvItem
            }, this.nlo = () => {
                var e = this.Pe?.OldRoleBondInfo.v9n;
                ControllerHolder_1.ControllerHolder.MapRogueController.OpenRogueFetterView(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.nlo]
        ]
    }
    OnStart() {
        this.yvu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.oWi)
    }
    Refresh(e, t, r) {
        var i = (this.Pe = e)
            .NewRoleBondInfo,
            e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(i.v9n),
            o = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(i.F6n);
        if (e && o) {
            var s = this.GetTexture(1),
                s = (this.SetTextureShowUntilLoaded(e.Icon, s), s.SetChangeColor(0 === i.F6n, s.changeColor),
                    this.GetSprite(0)),
                o = UE.Color.FromHex(o.LvColor),
                a = (s.SetColor(o), s.SetUIActive(0 < i.F6n), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                        2), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                        "RogueRes_FightFormation_RoleLevel", i.F6n), this.GetText(5)
                    .SetText(i.Whc.toString()), []),
                o = Array.from(e.StarMap.entries())
                .sort((e, t) => e[0] - t[0]);
            if (0 < o.length) {
                var n, u, h = o.at(-1)[0];
                for ([n, u] of o) {
                    var l = {
                        StageLv: n,
                        StageStarLv: u,
                        CurrentLv: i.F6n,
                        MaxLv: h
                    };
                    a.push(l)
                }
                this.yvu.RefreshByData(a, void 0, !0)
            } else this.yvu.SetActive(!1);
            this.GetItem(4)
                .SetUIActive(!1)
        }
    }
    async OnBeforeStartAsync() {
        return this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), super
            .OnBeforeStartAsync()
    }
    OnBeforeHide() {
        this.RemoveTimer()
    }
    PlayExpAnimation() {
        0 !== this.Pe?.OldRoleBondInfo.ef1 && this.RemoveTimer()
    }
    RemoveTimer() {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
}
exports.RogueBattleFetterUpItem = RogueBattleFetterUpItem;
//# sourceMappingURL=RogueBattleFetterUpItem.js.map
