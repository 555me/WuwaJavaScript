"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomInteractController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
ModelManager_1 = require("../../../Manager/ModelManager");
InputDefine_1 = require("../../../NewWorld/Character/Common/Component/Input/InputLayerFunction/InputDefine");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
PhantomUtil_1 = require("../PhantomUtil");
PhantomInteractDefine_1 = require("./PhantomInteractDefine");
class PhantomInteractController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(24854, PhantomInteractController.oMf), Net_1.Net.Register(28279, PhantomInteractController.nMf)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(24854), Net_1.Net.UnRegister(28279)
    }
    static OpenPhantomVisionSummonView(e, t)
    {
        var n = ModelManager_1.ModelManager.PhantomInteractModel;
        n.InitEditViewModel(0), n.CacheOpenSkillInfo(e, t), UiManager_1.UiManager.OpenView("PhantomInteractSummonView", n.InteractInfoData)
    }
    static OpenPhantomVisionEditView(e = 0; t = !1)
    {
        var n = ModelManager_1.ModelManager.PhantomInteractModel;
        o = (n.InitEditViewModel(e), new PhantomInteractDefine_1.PhantomInteractEditViewParam);
        o.InfoData = n.InteractInfoData;
        o.OpenSlotIndex = e;
        o.FromSummonView = t, UiManager_1.UiManager.OpenView("PhantomInteractEditView", o)
    }
    static BeginVisionSkill(e)
    {
        var t, n;
        o = ModelManager_1.ModelManager.PhantomInteractModel;
        r = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        r && (t = r.GetComponent(46); n = r.GetComponent(232), t) && n && (n = PhantomUtil_1.PhantomUtil.BeforeVisionSkillExecute(r, e); o.SetSummonMonsterId(e), t.BeginSkillAsync(InputDefine_1.SKILL_ID_SHOW_VISION, n))
    }
    static UpdateEquippedPhantom()
    {
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        n = Protocol_1.Aki.Protocol.Zpf.create();
        for (let e = 0; e < t.InteractInfoData.EquippedVisionData.length; e++)
        {
            var o = t.InteractInfoData.EquippedVisionData[e];
            n.hvf[e] = o.MonsterId
        }
        Net_1.Net.CallAsync(22676, n)
    }
    static UpdateEquippedPhantomSkin(e, t)
    {
        var n = Protocol_1.Aki.Protocol.tvf.create();
        n._vf = [
        {
            TIs: e,
            Z7n: t
        }], Net_1.Net.CallAsync(25654, n)
    }
}(exports.PhantomInteractController = PhantomInteractController).oMf = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "收到声骸互动全量信息"), ModelManager_1.ModelManager.PhantomInteractModel.InteractInfoData.LoadFromProto(e)
};
PhantomInteractController.nMf = e =>
{
    var t = ModelManager_1.ModelManager.PhantomInteractModel.InteractInfoData.UpdateFromProto(e);
    e = e.lvf;
    t && e?.svf && ModelManager_1.ModelManager.PhantomInteractModel.SetPhantomInteractUnlockRedDot(e.TIs, !0)
};
//# sourceMappingURL=PhantomInteractController.js.map
