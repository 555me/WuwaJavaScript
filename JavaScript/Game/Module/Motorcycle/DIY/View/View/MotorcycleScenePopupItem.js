"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleScenePopupItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class MotorcycleScenePopupItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.uMr = void 0;
        this.OnClickToggleBack = void 0;
        this.GetCurrentSceneId = void 0;
        this.Lke = () =>
        {
            var t;
            return !!this.uMr && (t = this.GetCurrentSceneId?.() ?? 0; this.uMr !== t)
        };
        this.kqe = () =>
        {
            this.uMr && this.OnClickToggleBack?.(this.uMr)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).CanExecuteChange.Bind(this.Lke)
    }
    Refresh(t, e, i)
    {
        this.uMr = t;
        this.GridIndex = i;
        this.DisplayIndex = i;
        var i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSceneConfig(t);
        r = t === ModelManager_1.ModelManager.MotorcycleDiyModel.GetCurrentSceneId();
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.HasScene(t);
        this.SetTextureByPath(i.SceneIcon; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.SceneName);
        this.GetItem(3).SetUIActive(r);
        this.GetItem(4).SetUIActive(!t);
        this.RefreshRedDot()
    }
    RefreshRedDot()
    {
        var t, e;
        this.uMr && (t = this.GetItem(5); e = ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewScene(this.uMr); t.SetUIActive(e))
    }
    Clear()
    {
        this.uMr = void 0
    }
    GetKey(t, e)
    {
        return t
    }
    SetToggleState(t, e)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleStateForce(t, e)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0).SetToggleStateForce(0)
    }
}
exports.MotorcycleScenePopupItem = MotorcycleScenePopupItem;
//# sourceMappingURL=MotorcycleScenePopupItem.js.map
