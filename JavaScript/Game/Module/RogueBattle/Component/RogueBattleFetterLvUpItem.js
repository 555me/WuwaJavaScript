"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleFetterLvUpItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RogueBattleFetterLvUpItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.pvu = void 0, this.vvu = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.pvu = new FetterItem, t.push(this.pvu.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())), this.vvu = new FetterItem, t.push(this.vvu.CreateThenShowByActorAsync(this
            .GetItem(2)
            .GetOwner())), await Promise.all(t)
    }
    Refresh(t, e, r) {
        var i = t.OldRoleBondInfo,
            s = t.NewRoleBondInfo,
            a = t.NewRoleBondInfo.v9n,
            o = ConfigManager_1.ConfigManager.RogueBattleConfig?.GetRogueResBond(a),
            o = (o && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), o.Name), {
                Id: a,
                Lv: i.F6n,
                Star: i.Whc,
                IsLevelUp: !1
            }),
            o = (this.pvu.Refresh(o), {
                Id: a,
                Lv: s.F6n,
                Star: i.Whc + t.AddStar,
                IsLevelUp: s.F6n > i.F6n
            });
        this.vvu.Refresh(o)
    }
}
exports.RogueBattleFetterLvUpItem = RogueBattleFetterLvUpItem;
class FetterItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        var e, r = ConfigManager_1.ConfigManager.RogueBattleConfig?.GetRogueResBond(t.Id),
            i = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(t.Lv);
        r && i && ((e = this.GetTexture(1))
            .SetChangeColor(0 === t.Lv, e.changeColor), this.SetTextureShowUntilLoaded(r.Icon, e), r = this
            .GetSprite(0), e = UE.Color.FromHex(i.LvColor), r.SetColor(e), r.SetUIActive(0 < t.Lv), this
            .GetText(2)
            .SetText(t.Star.toString()))
    }
}
//# sourceMappingURL=RogueBattleFetterLvUpItem.js.map
