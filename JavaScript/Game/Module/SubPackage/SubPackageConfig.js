"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SubPackageConfig = void 0;
const DownLoadSubPackageAll_1 = require("../../../Core/Define/ConfigQuery/DownLoadSubPackageAll");
DownLoadSubPackageById_1 = require("../../../Core/Define/ConfigQuery/DownLoadSubPackageById");
DownLoadSubPackageByVersion_1 = require("../../../Core/Define/ConfigQuery/DownLoadSubPackageByVersion");
DownLoadVersionByType_1 = require("../../../Core/Define/ConfigQuery/DownLoadVersionByType");
DownLoadVersionByVersion_1 = require("../../../Core/Define/ConfigQuery/DownLoadVersionByVersion");
VideoDataByBelongBranch_1 = require("../../../Core/Define/ConfigQuery/VideoDataByBelongBranch");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class SubPackageConfig extends ConfigBase_1.ConfigBase
{

    GetDownLoadSubPackageById(e)
    {

        return DownLoadSubPackageById_1.configDownLoadSubPackageById.GetConfig(e)
    }
    GetDownLoadVersionByVersion(e)
    {

        return DownLoadVersionByVersion_1.configDownLoadVersionByVersion.GetConfig(e)
    }
    GetDownLoadVersionByType(e)
    {

        return DownLoadVersionByType_1.configDownLoadVersionByType.GetConfigList(e)
    }
    GetDownLoadSubPackageList()
    {

        return DownLoadSubPackageAll_1.configDownLoadSubPackageAll.GetConfigList()
    }
    GetDownLoadSubPackageListByVersion(e)
    {

        return DownLoadSubPackageByVersion_1.configDownLoadSubPackageByVersion.GetConfigList(e)
    }
    GetVideoDataByBranch(e)
    {

        return VideoDataByBelongBranch_1.configVideoDataByBelongBranch.GetConfigList(e)
    }
}
exports.SubPackageConfig = SubPackageConfig;
//# sourceMappingURL=SubPackageConfig.js.map
