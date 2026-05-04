<div class="row">
    <div class="col-md-6">
        <label for="sevieritytype" style="margin-left: 6%" >Source IP Type</label>
        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
        <div id="sourceSevierity" style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;margin-left:6%">
            <select id="source_ip_type" name="source_ip_type" class="form-control" style="width: 88%; height: 36px ;margin-left: 6%" data-toogle="tooltip"  onchange="getsourceipp(this.value);">
                <option value="-1">Please Select Source IP </option>
                <option value="any">Any</option>
                <option value="custom">Custom</option>
            </select>
        </div>
    </div>
    <!--<input type="hidden" id="finalsourceip" name="finalsourceip" value="">-->
    <div class="col-md-6">
        <div style=" margin-left: 1%;" >
            <label for="rulemsgupdate"> Custom Source IP</label>
            <input type="text" id="customip"  name="customip" style="width: 90%;height: 36px; margin-bottom: 5%;color: #6c7293; background-color: #2A3038;" class="frulemsgorm-control" placeholder=" Enter Source IP" >
        </div>

    </div>
</div>

<div class="row">
    <div class="col-md-6">
        <label for="sevieritytype" style="margin-left: 6%" >Source Port Type</label>
        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
        <div id="sourceSevierity"style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;margin-left:6%">
            <select id="source_port" name="source_port" class="form-control" style="width: 88%; height: 36px;margin-left: 6%;color: #6c7293; background-color: #2A3038;" data-toogle="tooltip"  onchange="getsourceport(this.value);">
                <option value="-1">Please Select Source Port </option>
                <option value="any">Any</option>
                <option value="custom">Custom</option>
            </select>
        </div>
    </div>
    <div class="col-md-6">
        <div id ="customsource_divofSorceIp" style=" margin-left: 1%;" >
            <label for="rulemsgupdate"> Custom Source Port</label>
            <input type="text" id="custom_source_portval"  name="custom_source_portval" style="width: 90%;height: 36px; margin-bottom: 5%;color: #6c7293; background-color: #2A3038;" class="frulemsgorm-control" placeholder=" Enter Source Port" tabindex="4">
        </div>

    </div>
</div>
<div class="row">
    <div class="col-md-6">
        <div id ="customsource_divofSorceIp" style=" margin-left: 6%;" >
            <label for="rulemsgupdate">Application Name (Optional)</label>
            <input type="text" id="appname"  name="appname" style="width: 95%;height: 36px; margin-bottom: 5%;color: #6c7293; background-color: #2A3038;" class="frulemsgorm-control" placeholder=" Enter Application Name" tabindex="4">
        </div>
    </div>
    <div class="col-md-6">
        <label for="sevieritytype" style="margin-left: 2%" >Protocol</label>
        <!--                                     <div class="form-group" id="SetsevieritytypeOfSource" >-->
        <div id="sourceSevierity" style="width: 90%;color: #6c7293; background-color: #2A3038;height:36px;margin-left:2%">
            <select id="protocol" name="protocol" class="form-control" style="width: 90%; height: 36px ;margin-left: 1%;color: #6c7293; background-color: #2A3038;" data-toogle="tooltip">
                <option value="-1">Please Select Protocol </option>
                <option value="TCP">TCP</option>
                <option value="UDP">UDP</option>
            </select>
        </div>
    </div>
</div>



