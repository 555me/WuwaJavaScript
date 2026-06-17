"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GreatSwordCountDownView = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class GreatSwordCountDownView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.mNe = 0;
        this.MYt = 0;
        this.f6a = 0;
        this.gkd = 10;
        this.AYt = void 0;
        this.hQc = void 0;
        this.Nqa = void 0;
        this.Fqa = void 0;
        this.QWc = void 0;
        this.KWc = (e, i) =>
        {

            this.f6a = this.mNe;
            this.mNe = e;
            this.mNe <= 0 ? this.Qtd() : (this.XWc(); this.Ktd(), i && this.Xtd(i))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIArtText]]
    }
    OnAddEventListener()
    {

        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGamePlayCdChanged; this.KWc)
    }
    OnRemoveEventListener()
    {

        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGamePlayCdChanged; this.KWc)
    }
    OnStart()
    {

        this.AYt = this.GetArtText(0);
        this.hQc = this.GetArtText(3);
        this.Nqa = this.AYt.GetArtTextData();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("TextData_NumB1");
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LGUIArtTextData, (e, i) =>
        {

            e && e.IsValid() && (this.Fqa = e)
        }, 100; this.MemoryTag);
        this.QWc = this.GetTexture(2)
    }
    Qtd()
    {

        ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !0;
        this.CloseMe(e =>
        {

            e && (ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !1)
        })
    }
    Ktd()
    {

        var e = this.mNe >= this.gkd;
        i = this.f6a >= this.gkd;
        i && !e ? (this.UiViewSequence?.PlaySequence("ColorChange"); this.AYt?.SetArtTextData(this.Fqa)) : !i && e && (this.UiViewSequence?.PlaySequence("ColorChange1"); this.AYt?.SetArtTextData(this.Nqa))
    }
    Xtd(e)
    {

        var i;
        0 === this.MYt ? this.MYt = e : (i = Math.round((e - this.MYt) / 1e3); this.MYt = e, 0 !== i && this.Ytd(i))
    }
    Ytd(e)
    {

        this.hQc?.SetText((0 < e ? "+" : "-") + Math.abs(e) + "s");
        e = e < 0;
        this.hQc?.SetArtTextData(e ? this.Fqa : this.Nqa);
        this.YWc(e);
        this.UiViewSequence?.HasSequenceNameInPlaying("TimeIn") && this.UiViewSequence?.StopSequenceByKey("TimeIn", !1, !0);
        this.UiViewSequence?.PlaySequence("TimeIn")
    }
    XWc()
    {

        var e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(this.mNe);
        this.AYt?.SetText(e)
    }
    YWc(e)
    {

        this.QWc && (this.QWc.SetUIActive(!1); e = e ? "T_BlackBladeCountDownBgRed" : "T_BlackBladeCountDownBgGreen"; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.SetTextureByPath(e; this.QWc, void 0, () =>
        {

            this.QWc?.SetUIActive(!0)
        }))
    }
}
exports.GreatSwordCountDownView = GreatSwordCountDownView;
//# sourceMappingURL=GreatSwordCountDownView.js.map
