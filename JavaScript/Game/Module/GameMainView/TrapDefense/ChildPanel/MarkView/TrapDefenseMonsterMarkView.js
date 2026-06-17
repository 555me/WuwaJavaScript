"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterMarkView = void 0;
const UE = require("ue"),
    TowerDefenseEventController_1 = require("../../../../TowerDefenseEvent/TowerDefenseEventController"),
    TrapDefenseDefine_1 = require("../../../../TrapDefense/TrapDefenseDefine"),
    TrapDefenseMarkView_1 = require("./TrapDefenseMarkView");
class TrapDefenseMonsterMarkView extends TrapDefenseMarkView_1.TrapDefenseMarkView {
    constructor(e) {
        super(e), this.A2d = 0, this.NeedUpdatePositionInner = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetRootItem()
            .SetAlpha(0), this.Kbe()
    }
    Kbe() {
        var e = this.GetMarkData();
        if (e && e.EnemyType !== this.A2d) {
            this.A2d = e.EnemyType;
            const r = this.GetSprite(0);
            1 === TowerDefenseEventController_1.TowerDefenseEventController.ProcessStatus ? this
                .SetSpriteByPath(TrapDefenseDefine_1.enemyResourcePreviewRecord[e.EnemyType], r, !0, void 0,
                () => {
                        r.SetUIActive(!0)
                    }) : this.SetSpriteByPath(TrapDefenseDefine_1.enemyResourceBattleRecord[e.EnemyType], r, !0,
                    void 0, () => {
                        r.SetUIActive(!0)
                    })
        }
    }
    UpdatePosition(e, r) {
        this.Kbe(), super.UpdatePosition(e, r)
    }
}
exports.TrapDefenseMonsterMarkView = TrapDefenseMonsterMarkView;
//# sourceMappingURL=TrapDefenseMonsterMarkView.js.map
