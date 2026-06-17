"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotographDropDownSetup = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
PhotographController_1 = require("../PhotographController");
PhotographSetupBase_1 = require("./PhotographSetupBase");
class PhotographDropDownSetup extends PhotographSetupBase_1.PhotographSetupBase
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0;
        this.hbi = void 0;
        this.g8e = e =>
        {

            return new LguiUtil_1.TableTextArgNew(e.TextId)
        };
        this.aHp = () =>
        {

            this.MarkPhotoSetupRedDotAsRead(() =>
            {

                this.GetItem(2)?.SetUIActive(!1)
            })
        };
        this.ELt = (e, o) =>
        {

            var t;
            8 === this.SetupValueType && PhotographController_1.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, o.Id);
            this.SetupConfig.IsLocalStorage && ((t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.PhotographSetupOption) ?? new Map).set(this.SetupValueType, o.Id), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.PhotographSetupOption, t))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.hbi = new CommonDropDown_1.CommonDropDown(this.GetItem(1); e => new OneTextDropDownItem_1.OneTextDropDownItem(e); e => new OneTextTitleItem_1.OneTextTitleItem(e)), await this.hbi.Init();
        this.hbi.SetOnSelectCall(this.ELt);
        this.hbi.SetOnOpenCall(this.aHp)
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow()
    {

        this.SPe?.PlayLevelSequenceByName("Start01")
    }
    Initialize(e)
    {

        this.SetupValueType = e;
        this.Refresh();
        this.BNe()
    }
    BNe()
    {

        var e = this.GetItem(2);
        e && e.SetUIActive(this.IsPhotoSetupRedDotVisible())
    }
    Refresh()
    {

        var e, o;
        this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(this.SetupValueType);
        2 === this.SetupConfig.Type && (e = this.SetupConfig.Name; o = this.GetText(0), LguiUtil_1.LguiUtil.SetLocalTextNew(o, e); this._bi())
    }
    _bi()
    {

        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoDropDownDataList(this.SetupValueType).filter(e => e.IsShowInLowDevice || !Info_1.Info.IsLowMemoryDevice);
        const o = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType);
        this.hbi.InitScroll(e; this.g8e, e.findIndex(e => e.Id === o))
    }
    OnBeforeDestroy()
    {

        this.SPe = void 0
    }
}
exports.PhotographDropDownSetup = PhotographDropDownSetup;
//# sourceMappingURL=PhotographDropDownSetup.js.map
