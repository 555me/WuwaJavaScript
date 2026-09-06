"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeMechanicItemView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class MatchThreeMechanicItemView extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.jYe = () =>
        {
            var e;
            !this.Pe || this.Pe.EnvId <= 0 || (e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context) && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(e.LevelId, e.RoleId, !0, 0; this.Pe.EnvId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.jYe]]
    }
    Refresh(e)
    {
        this.Pe = e;
        this.GetItem(4)?.SetUIActive(e.ShowRemainTime);
        this.GetText(2)?.SetText(e.RemainRounds.toString());
        var r = this.GetText(3);
        r = (r?.SetUIActive(e.ShowRemainTime), r?.SetText(e.GenerateCount.toString()), (0; MatchThreeGameplayDefine_1.GetPieceRes)(e.TargetType)[1]);
        this.TrySetSpriteByPath(r ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r) : void 0; this.GetSprite(1), !1)
    }
}
exports.MatchThreeMechanicItemView = MatchThreeMechanicItemView;
//# sourceMappingURL=MatchThreeMechanicItemView.js.map
