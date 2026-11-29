"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractPointView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CombineKeyItem_1 = require("../../../Module/BattleUi/Views/KeyItem/CombineKeyItem");
SceneInteractPointViewBase_1 = require("./SceneInteractPointViewBase");
class SceneInteractPointView extends SceneInteractPointViewBase_1.SceneInteractPointViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.RefreshPosition(), Info_1.Info.IsInTouch() || (e = this.GetItem(4); this.Qtt = new CombineKeyItem_1.CombineKeyItem, await this.Qtt.CreateThenShowByActorAsync(e.GetOwner()); this.Qtt.RefreshAction(this.ActionName))
    }
    RefreshKeyAction(e)
    {
        this.ActionName = e;
        this.Qtt && (e ? (this.Qtt.RefreshAction(e); this.Qtt.SetActive(!0)) : this.Qtt.SetActive(!1))
    }
}
exports.SceneInteractPointView = SceneInteractPointView;
//# sourceMappingURL=SceneInteractPointView.js.map
