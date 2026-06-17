"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotographOptionSetup = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
PhotographController_1 = require("../PhotographController");
PhotographSetupBase_1 = require("./PhotographSetupBase");
class PhotographOptionSetup extends PhotographSetupBase_1.PhotographSetupBase
{

    constructor()
    {

        super(...arguments);
        this.AKi = 0;
        this.PKi = !1;
        this.MU_ = void 0;
        this.xKi = void 0;
        this.SPe = void 0;
        this.UFe = () =>
        {

            this.EUt(!this.PKi);
            this.wKi(this.PKi);
            this.BKi();
            this.xKi && this.xKi(this.AKi);
            this.MarkPhotoSetupRedDotAsRead(() =>
            {

                this.GetItem(2)?.SetUIActive(!1)
            })
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.UFe]]
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetButton(1).RootUIComp);
        this.MU_ = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {

        this.SPe.Clear();
        this.SPe = void 0;
        this.MU_ = void 0
    }
    OnBeforeShow()
    {

        this.MU_?.PlayLevelSequenceByName("Start02")
    }
    Initialize(t)
    {

        this.SetupValueType = t;
        this.Refresh();
        this.SetEnable(!0);
        this.BNe()
    }
    BNe()
    {

        var t = this.GetItem(2);
        t && t.SetUIActive(this.IsPhotoSetupRedDotVisible())
    }
    Mqt(t)
    {

        this.AKi = t;
        this.bKi(this.AKi);
        this.BKi()
    }
    Refresh()
    {

        var t, e;
        this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(this.SetupValueType);
        0 === this.SetupConfig.Type && (t = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType); this.Mqt(t); t = this.SetupConfig.Name; e = this.GetText(0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t))
    }
    SetEnable(t)
    {

        this.RootItem.SetAlpha(t ? 1 : .5);
        this.GetButton(1).SetEnable(t)
    }
    BindOnIndexChanged(t)
    {

        this.xKi = t
    }
    bKi(t)
    {

        var e = this.SetupConfig.Options.length - 1;
        this.EUt(t === e, !1)
    }
    wKi(t)
    {

        var e = this.SetupConfig.Options.length - 1;
        this.AKi = t ? e : 0
    }
    EUt(t; e = !0)
    {

        t = (this.PKi = t) ? "ClickL" : "ClickR";
        this.SPe?.PlayLevelSequenceByName(t), e || this.SPe?.StopSequenceByKey(t, !1, !0)
    }
    BKi()
    {

        PhotographController_1.PhotographController.SetPhotographOption(this.SetupConfig.ValueType; this.AKi)
    }
}
exports.PhotographOptionSetup = PhotographOptionSetup;
//# sourceMappingURL=PhotographOptionSetup.js.map
